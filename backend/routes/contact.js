import express from "express";
import rateLimit from "express-rate-limit";
import pool from "../db.js";

const router = express.Router();

const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many messages. Please try again later." },
});

function readRequiredText(value, field, limit, errors) {
  if (typeof value !== "string" || !value.trim()) {
    errors[field] = "Required";
    return null;
  }

  const text = value.trim();
  if (text.length > limit) {
    errors[field] = `Must be ${limit} characters or fewer`;
    return null;
  }

  return text;
}

router.post("/", submissionLimiter, async (req, res) => {
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({ message: "Request body must be a JSON object" });
  }

  const errors = {};
  const name = readRequiredText(req.body.name, "name", 150, errors);
  const email = readRequiredText(req.body.email, "email", 255, errors);
  const phone =
    req.body.phone == null || req.body.phone === ""
      ? null
      : readRequiredText(req.body.phone, "phone", 20, errors);
  const subject = readRequiredText(req.body.subject, "subject", 255, errors);
  const message = readRequiredText(req.body.message, "message", 10_000, errors);

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Must be a valid email address";
  }

  if (Object.keys(errors).length) {
    return res.status(400).json({
      message: "Invalid contact request",
      errors,
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO contacts (name, email, phone, subject, message)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [name, email, phone, subject, message]
    );

    if (!result.rows[0]) {
      throw new Error("Contact request insert did not return an ID");
    }

    return res.status(201).json({
      message: "Message received",
      id: result.rows[0].id,
    });
  } catch (error) {
    console.error("Contact request save error:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });
    return res.status(500).json({ message: "Could not save your message" });
  }
});

export default router;
