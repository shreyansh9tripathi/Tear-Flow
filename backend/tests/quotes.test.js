import assert from "node:assert/strict";
import { after, afterEach, before, test } from "node:test";
import express from "express";
import pool from "../db.js";
import quoteRoutes from "../routes/quotes.js";

const originalQuery = pool.query;
let server;
let baseUrl;

before(async () => {
  const app = express();
  app.use(express.json({ limit: "16kb" }));
  app.use("/api/quotes", quoteRoutes);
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
