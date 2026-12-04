
import express from "express";
import multer from "multer";
import pool from "../db.js";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { requireAdmin } from "../middleware/requireAdmin.js";

const router = express.Router();

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(currentDir, "../private_uploads");

fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    cb(null, `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "application/pdf"];

    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Only JPG, PNG and PDF files are allowed"));
    }

    cb(null, true);
  },
});

router.post("/", requireAdmin, upload.single("hardCopy"), async (req, res) => {
  const file = req.file;
  const client = await pool.connect();

  try {
    const {
      shopName,
      ownerName,
      whatsapp,
      email,
      address,
      publicContact,
      digitalSignature,
      dateTime,
      fullName,
      consentPrivacy,
      consentCommunication,
      informationConfirmed,
      verifiedBy,
      verifiedOn,
      officeSignature,
    } = req.body;

    if (
      !shopName?.trim() ||
      !ownerName?.trim() ||
      !whatsapp?.trim() ||
      !email?.trim() ||
      !address?.trim() ||
      !publicContact?.trim() ||
      !digitalSignature?.trim() ||
      !dateTime ||
      !fullName?.trim()
    ) {
      throw new Error("Please complete all required fields");
    }

    if (
      consentPrivacy !== "true" ||
      consentCommunication !== "true" ||
      informationConfirmed !== "true"
    ) {
      throw new Error("All three consent confirmations are required");
    }

    if (!file) {
      throw new Error("Signed hard copy is required");
    }

    await client.query("BEGIN");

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
        $11,$12,$13,$14,$15,$16,$17,$18
      )
      RETURNING id`,
      [
        shopName.trim(),
        ownerName.trim(),
        email.trim().toLowerCase(),
        whatsapp.trim(),
        shopName.trim(),
        ownerName.trim(),
        whatsapp.trim(),
        address.trim(),
        publicContact.trim(),
        digitalSignature.trim(),
        true,
        true,
        true,
        dateTime,
        fullName.trim(),
        verifiedBy || null,
        verifiedOn || null,
        officeSignature || null,
      ]
    );

    const clientId = result.rows[0].id;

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
        path.basename(file.path),
        path.basename(file.originalname),
        file.mimetype,
      ]
    );

    await client.query("COMMIT");

    return res.status(201).json({
      success: true,
      message: "Client saved successfully",
      clientId,
    });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});

    if (file) {
      await fs.promises.unlink(file.path).catch(() => {});
    }

    console.error("Add client error:", error.message);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  } finally {
    client.release();
  }
});

export default router;
