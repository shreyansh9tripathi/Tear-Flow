import bcrypt from "bcryptjs";
import { createInterface } from "node:readline/promises";
import pool from "../db.js";

function readHiddenPassword(prompt) {
  if (!process.stdin.isTTY || typeof process.stdin.setRawMode !== "function") {
    throw new Error("Run this command in an interactive terminal to enter the password safely");
  }

  return new Promise((resolve, reject) => {
    let password = "";
    const stdin = process.stdin;
    const onData = (chunk) => {
      for (const character of chunk) {
        if (character === "\u0003") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          reject(new Error("Admin setup cancelled"));
          return;
        }

        if (character === "\r" || character === "\n") {
          stdin.setRawMode(false);
          stdin.pause();
          stdin.off("data", onData);
          process.stdout.write("\n");
          resolve(password);
          return;
        }

        if (character === "\u0008" || character === "\u007f") {
          const characters = Array.from(password);
          if (characters.length) {
            characters.pop();
            password = characters.join("");
            process.stdout.write("\b \b");
          }
        } else if (character >= " ") {
          password += character;
          process.stdout.write("*");
        }
      }
    };

    process.stdout.write(prompt);
    stdin.setEncoding("utf8");
    stdin.setRawMode(true);
    stdin.resume();
    stdin.on("data", onData);
  });
}

const prompt = createInterface({
  input: process.stdin,
  output: process.stdout,
});

try {
  const resetPassword = process.argv.includes("--reset");
  let username;
  let email;
  let identifier;

  if (resetPassword) {
    identifier = (await prompt.question("Admin email or username: ")).trim();
  } else {
    username = (await prompt.question("Admin username: ")).trim();
    email = (await prompt.question("Admin email: ")).trim().toLowerCase();
  }

  prompt.close();
  const password = await readHiddenPassword("Admin password (minimum 12 characters): ");

  if (resetPassword) {
    if (!identifier || identifier.length > 255) {
      throw new Error("Enter the admin email or username");
    }
  } else {
    if (!/^[a-zA-Z0-9._-]{3,80}$/.test(username)) {
      throw new Error("Username must be 3-80 characters (letters, numbers, dot, underscore or hyphen)");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) {
      throw new Error("Enter a valid email address (maximum 255 characters)");
    }
  }

  if (password.length < 12 || Buffer.byteLength(password, "utf8") > 72) {
    throw new Error("Password must be between 12 and 72 characters");
  }

  const passwordHash = await bcrypt.hash(password, 12);

  if (resetPassword) {
    const result = await pool.query(
      `UPDATE admin_users
       SET password_hash = $1
       WHERE LOWER(email) = LOWER($2) OR LOWER(username) = LOWER($2)
       RETURNING id`,
      [passwordHash, identifier]
    );

    if (result.rowCount !== 1) {
      throw new Error(
        result.rowCount
          ? "More than one admin matched; use a unique email address"
          : "No admin account matched that email or username"
      );
    }

    console.log("Admin password reset successfully");
  } else {
    await pool.query(
      `INSERT INTO admin_users (username, email, password_hash)
       VALUES ($1, $2, $3)`,
      [username, email, passwordHash]
    );
    console.log("Admin account created");
  }
} catch (error) {
  console.error("Could not create admin:", error.message);
  process.exitCode = 1;
} finally {
  prompt.close();
  await pool.end();
}
