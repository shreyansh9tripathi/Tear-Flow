
import express from "express";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import pool from "../db.js";
import { createAdminToken, requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { message: "Too many login attempts. Try again later." },
});

const maxPageSize = 100;
const enquiryTables = {
  quote: "quote_requests",
  contact: "contacts",
};

router.post("/login", loginLimiter, async (req, res) => {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ message: "Request body must be a JSON object" });
    }

    const { username, password } = req.body;

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username.trim() ||
      !password ||
      username.length > 255 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        message: "Username and password are required",
      });
    }

    const result = await pool.query(
      `SELECT id, username, email, password_hash
       FROM admin_users
       WHERE LOWER(username) = LOWER($1) OR LOWER(email) = LOWER($1)
       LIMIT 1`,
      [username.trim()]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid login credentials" });
    }

    const admin = result.rows[0];

    const isValid = await bcrypt.compare(password, admin.password_hash);

    if (!isValid) {
      return res.status(401).json({ message: "Invalid login credentials" });
    }

    const token = createAdminToken(admin);

    return res.status(200).json({
      message: "Login successful",
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
      },
    });
  } catch (error) {
    console.error("Admin login error:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });

    return res.status(500).json({
      message: "Could not log in",
    });
  }
});

router.get("/session", requireAdmin, (req, res) => {
  res.set("Cache-Control", "no-store");
  return res.json({
    authenticated: true,
    admin: {
      id: req.admin.sub,
      username: req.admin.username,
    },
  });
});

router.get("/inquiries", requireAdmin, async (req, res) => {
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
    const [inquiries, count] = await Promise.all([
      pool.query(
        `SELECT id, 'quote'::text AS type, name, email, company,
                project_type, NULL::varchar AS subject, budget, timeline,
                details, status, created_at
         FROM quote_requests
         UNION ALL
         SELECT id, 'contact'::text AS type, name, email, NULL::varchar AS company,
                NULL::varchar AS project_type, subject, NULL::varchar AS budget,
                NULL::varchar AS timeline, message AS details, status, created_at
         FROM contacts
         ORDER BY created_at DESC, type, id DESC
         LIMIT $1 OFFSET $2`,
        [limit, offset]
      ),
      pool.query(
        `SELECT (
          (SELECT COUNT(*) FROM quote_requests) +
          (SELECT COUNT(*) FROM contacts)
        )::int AS total`
      ),
    ]);

    res.set("Cache-Control", "no-store");
    return res.json({
      inquiries: inquiries.rows,
      pagination: {
        page,
        limit,
        total: count.rows[0].total,
        totalPages: Math.ceil(count.rows[0].total / limit),
      },
    });
  } catch (error) {
    console.error("Admin inquiry list error:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });
    return res.status(503).json({ message: "Could not load enquiries" });
  }
});

router.patch("/inquiries/:type/:id", requireAdmin, async (req, res) => {
  const table = Object.hasOwn(enquiryTables, req.params.type)
    ? enquiryTables[req.params.type]
    : null;
  const id = Number(req.params.id);
  const status = req.body?.status;

  if (!table) {
    return res.status(400).json({ message: "Type must be quote or contact" });
  }

  if (!Number.isSafeInteger(id) || id < 1 || id > 2_147_483_647) {
    return res.status(400).json({ message: "Enquiry ID must be a positive integer" });
  }

  if (
    typeof status !== "string" ||
    !status.trim() ||
    status.trim().length > 50
  ) {
    return res.status(400).json({
      message: "Status is required and must be 50 characters or fewer",
    });
  }

  try {
    const result = await pool.query(
      `UPDATE ${table}
       SET status = $1
       WHERE id = $2
       RETURNING id, status`,
      [status.trim(), id]
    );

    if (!result.rows[0]) {
      return res.status(404).json({ message: "Enquiry not found" });
    }

    res.set("Cache-Control", "no-store");
    return res.json({
      message: "Enquiry status updated",
      enquiry: {
        id: result.rows[0].id,
        type: req.params.type,
        status: result.rows[0].status,
      },
    });
  } catch (error) {
    console.error("Admin enquiry status update error:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });
    return res.status(503).json({ message: "Could not update enquiry status" });
  }
});

export default router;
