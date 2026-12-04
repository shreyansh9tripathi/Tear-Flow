import express from "express";
import pool from "../db.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();
const maxPageSize = 100;

const fieldLimits = {
  name: 150,
  email: 255,
  company: 255,
  projectType: 100,
  budget: 100,
  timeline: 100,
  details: 10_000,
};

function readText(value, field, errors, { required = false } = {}) {
  if (value == null && !required) return null;

  if (typeof value !== "string") {
    errors[field] = "Must be a string";
    return null;
  }

  const text = value.trim();

  if (!text) {
    if (required) errors[field] = "Required";
    return null;
  }

  if (text.length > fieldLimits[field]) {
    errors[field] = `Must be ${fieldLimits[field]} characters or fewer`;
    return null;
  }

  return text;
}

router.get("/", requireAdmin, async (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 25);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > maxPageSize
  ) {
    return res.status(400).json({
      message: `Page must be a positive integer and limit must be between 1 and ${maxPageSize}`,
    });
  }

  try {
    const offset = (page - 1) * limit;
    const [requests, count] = await Promise.all([
      pool.query(
        `SELECT id, name, email, company, project_type, budget, timeline, details, created_at
         FROM quote_requests
         ORDER BY created_at DESC, id DESC
         LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      pool.query("SELECT COUNT(*)::int AS total FROM quote_requests"),
    ]);

    res.set("Cache-Control", "no-store");
    return res.json({
      requests: requests.rows,
      pagination: {
        page,
        limit,
        total: count.rows[0].total,
        totalPages: Math.ceil(count.rows[0].total / limit),
      },
    });
  } catch (error) {
    console.error("Quote list error:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });
    return res.status(503).json({ message: "Could not load quote requests" });
  }
});

router.post("/", async (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object" });
  }

  const body = req.body;
  const errors = {};
  const name = readText(body.name, "name", errors, { required: true });
  const email = readText(body.email, "email", errors, { required: true });
  const projectType = readText(
    body.projectType ?? body.project_type,
    "projectType",
    errors,
    { required: true }
  );
  const details = readText(body.details, "details", errors, { required: true });
  const company = readText(body.company, "company", errors);
  const budget = readText(body.budget, "budget", errors);
  const timeline = readText(body.timeline, "timeline", errors);

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Must be a valid email address";
  }

  if (Object.keys(errors).length) {
    const missingFields = Object.entries(errors)
      .filter(([, message]) => message === "Required")
      .map(([field]) => field);

    return res.status(400).json({
      message: missingFields.length
        ? "Missing or invalid required fields"
        : "Invalid quote request",
      ...(missingFields.length ? { fields: missingFields } : {}),
      errors,
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO quote_requests
       (name, email, company, project_type, budget, timeline, details)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [name, email, company, projectType, budget, timeline, details]
    );

    if (!result.rows[0]) {
      throw new Error("Quote insert did not return an ID");
    }

    res.status(201).json({
      message: "Quote request saved",
      id: result.rows[0].id,
    });
  } catch (error) {
    console.error("Quote save error:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });
    res.status(500).json({ message: "Could not save quote request" });
  }
});

export default router;