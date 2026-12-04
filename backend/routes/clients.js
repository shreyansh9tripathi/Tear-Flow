import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import multer from "multer";
import pool from "../db.js";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(currentDir, "../private_uploads");
const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "application/pdf",
]);

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, uploadDir),
  filename: (_req, file, callback) => {
    callback(
      null,
      `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`
    );
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      return callback(new Error("Only JPG, PNG and PDF files are allowed"));
    }

    return callback(null, true);
  },
});

function parseUpload(req, res, next) {
  upload.single("hardCopy")(req, res, (error) => {
    if (error) {
      const status = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;
      return res.status(status).json({ message: error.message });
    }

    return next();
  });
}

async function removeUpload(file) {
  if (!file) return;

  try {
    await fs.promises.unlink(file.path);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Could not remove rejected client upload:", error.message);
    }
  }
}

function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

router.post("/", requireAdmin, parseUpload, async (req, res) => {
  const body = req.body ?? {};
  const fields = {
    shopName: cleanText(body.shopName),
    ownerName: cleanText(body.ownerName),
    whatsapp: cleanText(body.whatsapp),
    email: cleanText(body.email).toLowerCase(),
    address: cleanText(body.address),
    idProof: cleanText(body.idProof),
    publicContact: cleanText(body.publicContact),
    digitalSignature: cleanText(body.digitalSignature),
    dateTime: cleanText(body.dateTime),
    fullName: cleanText(body.fullName),
    verifiedBy: cleanText(body.verifiedBy),
    verifiedOn: cleanText(body.verifiedOn),
    officeSignature: cleanText(body.officeSignature),
  };
  const requiredFields = [
    "shopName",
    "ownerName",
    "whatsapp",
    "email",
    "address",
    "idProof",
    "publicContact",
    "digitalSignature",
    "dateTime",
    "fullName",
  ];
  const missingFields = requiredFields.filter((field) => !fields[field]);

  if (
    missingFields.length ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) ||
    !Number.isFinite(Date.parse(fields.dateTime)) ||
    (fields.verifiedOn && !/^\d{4}-\d{2}-\d{2}$/.test(fields.verifiedOn)) ||
    ["consentPrivacy", "consentCommunication", "informationConfirmed"].some(
      (field) => body[field] !== "true"
    )
  ) {
    await removeUpload(req.file);
    return res.status(400).json({
      message: missingFields.length
        ? `Complete required fields: ${missingFields.join(", ")}`
        : "Check the email, date and consent confirmations",
    });
  }

  if (!req.file) {
    return res.status(400).json({ message: "Signed hard copy is required" });
  }

  if (req.file.originalname.length > 255) {
    await removeUpload(req.file);
    return res.status(400).json({ message: "Filename must be 255 characters or fewer" });
  }

  const fieldLimits = {
    shopName: 255,
    ownerName: 255,
    whatsapp: 50,
    email: 255,
    idProof: 255,
    publicContact: 255,
    fullName: 255,
    verifiedBy: 255,
  };
  const oversizedFields = Object.entries(fieldLimits)
    .filter(([field, limit]) => fields[field].length > limit)
    .map(([field]) => field);

  if (oversizedFields.length) {
    await removeUpload(req.file);
    return res.status(400).json({
      message: `These fields are too long: ${oversizedFields.join(", ")}`,
    });
  }

  let client;
  let transactionStarted = false;

  try {
    client = await pool.connect();
    await client.query("BEGIN");
    transactionStarted = true;

    const result = await client.query(
      `INSERT INTO clients (
        company_name,
        contact_person,
        email,
        phone,
        shop_name,
        owner_name,
        whatsapp,
        shop_address,
        id_proof,
        public_contact,
        digital_signature,
        consent_privacy,
        consent_communication,
        information_confirmed,
        signed_at,
        full_name,
        verified_by,
        verified_on,
        office_signature
      )
      VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
        $11,$12,$13,$14,$15,$16,$17,$18,$19
      )
      RETURNING id`,
      [
        fields.shopName,
        fields.ownerName,
        fields.email,
        fields.whatsapp,
        fields.shopName,
        fields.ownerName,
        fields.whatsapp,
        fields.address,
        fields.idProof,
        fields.publicContact,
        fields.digitalSignature,
        true,
        true,
        true,
        fields.dateTime,
        fields.fullName,
        fields.verifiedBy || null,
        fields.verifiedOn || null,
        fields.officeSignature || null,
      ]
    );

    const clientId = result.rows[0]?.id;
    if (!clientId) {
      throw new Error("Client insert did not return an ID");
    }

    await client.query(
      `INSERT INTO client_documents (
        client_id,
        document_type,
        storage_key,
        original_filename,
        mime_type
      )
      VALUES ($1, $2, $3, $4, $5)`,
      [
        clientId,
        "signed_consent",
        path.basename(req.file.filename),
        path.basename(req.file.originalname),
        req.file.mimetype,
      ]
    );

    await client.query("COMMIT");
    transactionStarted = false;
    return res.status(201).json({
      success: true,
      message: "Client saved successfully",
      clientId,
    });
  } catch (error) {
    if (client && transactionStarted) {
      try {
        await client.query("ROLLBACK");
      } catch (rollbackError) {
        console.error("Client transaction rollback failed:", rollbackError.message);
      }
    }

    await removeUpload(req.file);
    console.error("Client save error:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });
    return res.status(500).json({ message: "Could not save client" });
  } finally {
    client?.release();
  }
});

export default router;
