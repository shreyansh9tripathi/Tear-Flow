import assert from "node:assert/strict";
import { after, afterEach, before, test } from "node:test";
import express from "express";
import bcrypt from "bcryptjs";
import pool from "../db.js";
import adminRoutes from "../routes/admin.js";
import contactRoutes from "../routes/contact.js";
import quoteRoutes from "../routes/quotes.js";
import { createAdminToken } from "../middleware/requireAdmin.js";

const originalQuery = pool.query;
let server;
let baseUrl;

before(async () => {
  const app = express();
  app.use(express.json({ limit: "16kb" }));
  app.use("/api/quotes", quoteRoutes);
  app.use("/api/contact", contactRoutes);
  app.use("/api/admin", adminRoutes);
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === "entity.parse.failed") {
      return res.status(400).json({ message: "Request body contains invalid JSON" });
    }
    if (error.type === "entity.too.large") {
      return res.status(413).json({ message: "Request body is too large" });
    }
    return res.status(500).json({ message: "Internal server error" });
  });

  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api/quotes`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  await pool.end();
});

afterEach(() => {
  pool.query = originalQuery;
});

async function postQuote(body) {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return { status: response.status, body: await response.json() };
}

async function postContact(body) {
  const response = await fetch(`${baseUrl.replace("/api/quotes", "")}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return { status: response.status, body: await response.json() };
}

async function getApi(path, token) {
  const response = await fetch(`${baseUrl.replace("/api/quotes", "")}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  return { status: response.status, body: await response.json() };
}

async function patchApi(path, token, body) {
  const response = await fetch(`${baseUrl.replace("/api/quotes", "")}${path}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return { status: response.status, body: await response.json() };
}

test("saves a valid quote and trims text fields", async () => {
  let queryValues;
  pool.query = async (_query, values) => {
    queryValues = values;
    return { rows: [{ id: 42 }] };
  };

  const result = await postQuote({
    name: "  Test User ",
    email: " person@example.com ",
    project_type: " Website Development ",
    details: " Build a site ",
  });

  assert.equal(result.status, 201);
  assert.deepEqual(result.body, { message: "Quote request saved", id: 42 });
  assert.deepEqual(queryValues, [
    "Test User",
    "person@example.com",
    null,
    "Website Development",
    null,
    null,
    "Build a site",
  ]);
});

test("returns field errors for missing or invalid values", async () => {
  const result = await postQuote({
    name: " ",
    email: "not-an-email",
    projectType: "Website",
    details: "Description",
  });

  assert.equal(result.status, 400);
  assert.deepEqual(result.body.fields, ["name"]);
  assert.equal(result.body.errors.name, "Required");
  assert.equal(result.body.errors.email, "Must be a valid email address");
});

test("rejects values that exceed database column limits", async () => {
  const result = await postQuote({
    name: "A".repeat(151),
    email: "person@example.com",
    projectType: "Website",
    details: "Description",
  });

  assert.equal(result.status, 400);
  assert.match(result.body.errors.name, /150 characters or fewer/);
});

test("returns a generic server error when the database insert fails", async () => {
  const originalConsoleError = console.error;
  console.error = () => {};
  pool.query = async () => {
    throw Object.assign(new Error("database detail"), { code: "TEST_ERROR" });
  };

  try {
    const result = await postQuote({
      name: "Test User",
      email: "person@example.com",
      projectType: "Website",
      details: "Description",
    });

    assert.equal(result.status, 500);
    assert.deepEqual(result.body, { message: "Could not save quote request" });
  } finally {
    console.error = originalConsoleError;
  }
});

test("requires an admin token before returning stored quote requests", async () => {
  const result = await getApi("/api/quotes");

  assert.equal(result.status, 401);
  assert.equal(result.body.message, "Admin login required");
});

test("returns paginated quote requests to an authenticated admin", async () => {
  const request = {
    id: 8,
    name: "Test User",
    email: "person@example.com",
    company: null,
    project_type: "Website",
    budget: null,
    timeline: null,
    details: "Project details",
    created_at: "2026-01-01T10:00:00.000Z",
  };
  pool.query = async (query) =>
    query.includes("COUNT(*)")
      ? { rows: [{ total: 1 }] }
      : { rows: [request] };

  const token = createAdminToken({ id: 1, username: "admin" });
  const result = await getApi("/api/quotes?page=1&limit=25", token);

  assert.equal(result.status, 200);
  assert.deepEqual(result.body.requests, [request]);
  assert.deepEqual(result.body.pagination, {
    page: 1,
    limit: 25,
    total: 1,
    totalPages: 1,
  });
});

test("rejects invalid quote-list pagination", async () => {
  const token = createAdminToken({ id: 1, username: "admin" });
  const result = await getApi("/api/quotes?page=0&limit=25", token);

  assert.equal(result.status, 400);
});

test("authenticates admins using the stored password hash", async () => {
  const passwordHash = await bcrypt.hash("correct-password", 4);
  pool.query = async () => ({
    rows: [
      {
        id: 1,
        username: "admin",
        email: "admin@example.com",
        password_hash: passwordHash,
      },
    ],
  });

  const response = await fetch(`${baseUrl.replace("/api/quotes", "")}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username: "ADMIN@example.com", password: "correct-password" }),
  });
  const result = await response.json();

  assert.equal(response.status, 200);
  assert.equal(result.admin.username, "admin");
  assert.ok(result.token);

  const session = await getApi("/api/admin/session", result.token);
  assert.equal(session.status, 200);
  assert.equal(session.body.authenticated, true);
});

test("saves a validated public contact message", async () => {
  let insertedQuery;
  let insertedValues;
  pool.query = async (query, values) => {
    insertedQuery = query;
    insertedValues = values;
    return { rows: [{ id: 12 }] };
  };

  const result = await postContact({
    name: "  Contact User ",
    email: " person@example.com ",
    subject: " Website enquiry ",
    message: " Hello TearFlow ",
  });

  assert.equal(result.status, 201);
  assert.deepEqual(result.body, { message: "Message received", id: 12 });
  assert.match(insertedQuery, /INSERT INTO contacts/);
  assert.deepEqual(insertedValues, [
    "Contact User",
    "person@example.com",
    null,
    "Website enquiry",
    "Hello TearFlow",
  ]);
});

test("rejects invalid public contact messages", async () => {
  const result = await postContact({
    name: "",
    email: "not-an-email",
    subject: "Help",
    message: "Message",
  });

  assert.equal(result.status, 400);
  assert.equal(result.body.errors.name, "Required");
  assert.equal(result.body.errors.email, "Must be a valid email address");
});

test("returns quote and contact enquiries together to an admin", async () => {
  const rows = [
    { id: 5, type: "contact", name: "Contact User" },
    { id: 4, type: "quote", name: "Quote User" },
  ];
  pool.query = async (query) =>
    query.includes("SELECT (")
      ? { rows: [{ total: 2 }] }
      : { rows };

  const token = createAdminToken({ id: 1, username: "admin" });
  const result = await getApi("/api/admin/inquiries?page=1&limit=25", token);

  assert.equal(result.status, 200);
  assert.deepEqual(result.body.inquiries, rows);
  assert.equal(result.body.pagination.total, 2);
});

test("updates quote and contact enquiry statuses for an admin", async () => {
  const updates = [];
  pool.query = async (query, values) => {
    updates.push({ query, values });
    return { rows: [{ id: values[1], status: values[0] }] };
  };

  const token = createAdminToken({ id: 1, username: "admin" });
  const quote = await patchApi("/api/admin/inquiries/quote/12", token, {
    status: "  awaiting customer  ",
  });
  const contact = await patchApi("/api/admin/inquiries/contact/13", token, {
    status: "resolved",
  });

  assert.equal(quote.status, 200);
  assert.deepEqual(quote.body.enquiry, {
    id: 12,
    type: "quote",
    status: "awaiting customer",
  });
  assert.equal(contact.status, 200);
  assert.deepEqual(contact.body.enquiry, {
    id: 13,
    type: "contact",
    status: "resolved",
  });
  assert.match(updates[0].query, /UPDATE quote_requests/);
  assert.match(updates[1].query, /UPDATE contacts/);
  assert.deepEqual(updates.map(({ values }) => values), [
    ["awaiting customer", 12],
    ["resolved", 13],
  ]);
});

test("validates enquiry status updates and requires an admin token", async () => {
  const token = createAdminToken({ id: 1, username: "admin" });

  const unauthorized = await fetch(
    `${baseUrl.replace("/api/quotes", "")}/api/admin/inquiries/quote/12`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "resolved" }),
    }
  );
  assert.equal(unauthorized.status, 401);

  const blankStatus = await patchApi(
    "/api/admin/inquiries/quote/12",
    token,
    { status: "  " }
  );
  assert.equal(blankStatus.status, 400);

  const oversizedStatus = await patchApi(
    "/api/admin/inquiries/quote/12",
    token,
    { status: "x".repeat(51) }
  );
  assert.equal(oversizedStatus.status, 400);

  const unsupportedType = await patchApi(
    "/api/admin/inquiries/other/12",
    token,
    { status: "resolved" }
  );
  assert.equal(unsupportedType.status, 400);

  const invalidId = await patchApi(
    "/api/admin/inquiries/contact/0",
    token,
    { status: "resolved" }
  );
  assert.equal(invalidId.status, 400);
});

test("returns 404 when an enquiry status target does not exist", async () => {
  pool.query = async () => ({ rows: [] });
  const token = createAdminToken({ id: 1, username: "admin" });

  const result = await patchApi(
    "/api/admin/inquiries/quote/999",
    token,
    { status: "resolved" }
  );

  assert.equal(result.status, 404);
  assert.deepEqual(result.body, { message: "Enquiry not found" });
});
