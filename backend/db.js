
import pg from "pg";
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const { Pool } = pg;


const requiredSettings = [
  "DB_HOST",
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD",
];

const missingSettings = requiredSettings.filter(
  (setting) => !process.env[setting]?.trim()
);

if (missingSettings.length) {
  throw new Error(
    `Missing database configuration: ${missingSettings.join(", ")}`
  );
}

const port = Number(process.env.DB_PORT || 5432);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("DB_PORT must be a valid port number");
}

const sslEnabled = process.env.DB_SSL === "true";

const pool = new Pool({
  host: process.env.DB_HOST,
  port,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,

  ssl: sslEnabled
    ? {
       ca: process.env.DB_CA_CERT || readFileSync(
  new URL("./ca.pem", import.meta.url),
  "utf8"
),
        rejectUnauthorized: true,
      }
    : false,

  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error.message);
});

export default pool;
