import express from "express";
import cors from "cors";
import pool from "./db.js";
import quoteRoutes from "./routes/quotes.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "16kb" }));

app.use("/api/quotes", quoteRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "TearFlow Backend is running",
  });
});

app.get("/api/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      message: "PostgreSQL connected successfully",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database health check failed:", {
      code: error.code ?? "UNKNOWN",
      message: error.message,
    });

    res.status(503).json({
      message: "Database connection failed",
    });
  }
});

app.use((error, req, res, next) => {
 if (res.headersSent) return next(error);

 if (error.type === "entity.parse.failed") {
   return res.status(400).json({ message: "Request body contains invalid JSON" });
 }

 if (error.type === "entity.too.large") {
   return res.status(413).json({ message: "Request body is too large" });
 }

 console.error("Unhandled request error:", error.message);
 return res.status(500).json({ message: "Internal server error" });
});

const port = Number(process.env.PORT || 5000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
 throw new Error("PORT must be a valid port number");
}

const server = app.listen(port, () => {
 console.log(`TearFlow backend running on port ${port}`);
});

function shutDown(signal) {
 console.log(`${signal} received; closing server`);
 server.close((error) => {
   if (error) {
     console.error("Server shutdown failed:", error.message);
     process.exitCode = 1;
   }

   pool
     .end()
     .catch((poolError) => {
       console.error("Database pool shutdown failed:", poolError.message);
       process.exitCode = 1;
     });
 });
}

process.once("SIGINT", () => shutDown("SIGINT"));
process.once("SIGTERM", () => shutDown("SIGTERM"));