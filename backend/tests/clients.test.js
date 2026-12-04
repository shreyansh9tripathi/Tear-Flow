import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { after, afterEach, before, test } from "node:test";
import express from "express";
import pool from "../db.js";
import clientRoutes from "../routes/clients.js";
import { createAdminToken } from "../middleware/requireAdmin.js";

const originalConnect = pool.connect;
const uploadDir = path.resolve("routes/../private_uploads");
let server;
let baseUrl;

before(async () => {
  const app = express();
  app.use("/api/clients", clientRoutes);
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api/clients`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  await pool.end();
});

afterEach(() => {
  pool.connect = originalConnect;
});

function createForm(consentPrivacy = "true") {
  const form = new FormData();
  const values = {
    shopName: "Sample Shop",
    ownerName: "Test Owner",
    whatsapp: "9000000000",
    email: "test-owner@example.invalid",
    address: "10 Sample Road",
    idProof: "Test ID 123",
    publicContact: "9000000000",
    digitalSignature: "Test Owner",
    dateTime: "2026-12-04T17:00",
    fullName: "Test Owner",
    verifiedBy: "Admin",
    verifiedOn: "2026-12-04",
    officeSignature: "Admin",
    consentPrivacy,
    consentCommunication: "true",
    informationConfirmed: "true",
  };

  for (const [key, value] of Object.entries(values)) {
    form.append(key, value);
  }

  form.append(
    "hardCopy",
    new Blob(["test document"], { type: "application/pdf" }),
    "consent.pdf"
  );
  return form;
}

async function postForm(token, form = createForm()) {
  const response = await fetch(baseUrl, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });

  return { status: response.status, body: await response.json() };
}

test("requires an admin token before accepting consent uploads", async () => {
  const result = await postForm(null);

  assert.equal(result.status, 401);
  assert.equal(result.body.message, "Admin login required");
});

test("saves consent fields and signed-file metadata for an admin", async () => {
  const queries = [];
  pool.connect = async () => ({
    async query(query, values = []) {
      queries.push({ query, values });
      if (query.includes("INSERT INTO clients")) {
        return { rows: [{ id: 27 }] };
      }
      return { rows: [] };
    },
    release() {},
  });

  const token = createAdminToken({ id: 1, username: "test-admin" });
  const result = await postForm(token);
  const documentInsert = queries.find(({ query }) =>
    query.includes("INSERT INTO client_documents")
  );

  if (documentInsert) {
    await fs.unlink(path.join(uploadDir, documentInsert.values[2]));
  }

  assert.equal(result.status, 201);
  assert.equal(result.body.clientId, 27);
  assert.ok(queries[1].query.includes("id_proof"));
  assert.equal(queries[1].values[8], "Test ID 123");
  assert.deepEqual(documentInsert.values.slice(0, 2), [27, "signed_consent"]);
  assert.equal(documentInsert.values[3], "consent.pdf");
});

test("rejects missing consent and does not write to the database", async () => {
  const filesBefore = new Set(await fs.readdir(uploadDir));
  pool.connect = async () => {
    throw new Error("Database should not be reached for invalid consent");
  };

  const token = createAdminToken({ id: 1, username: "test-admin" });
  const result = await postForm(token, createForm("false"));
  const filesAfter = await fs.readdir(uploadDir);
  const newFiles = filesAfter.filter((file) => !filesBefore.has(file));

  assert.equal(result.status, 400);
  assert.equal(result.body.message, "Check the email, date and consent confirmations");
  assert.deepEqual(newFiles, []);
});
