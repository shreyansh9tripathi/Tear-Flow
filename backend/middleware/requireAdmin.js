import jwt from "jsonwebtoken";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret || Buffer.byteLength(secret) < 32) {
    throw new Error("JWT_SECRET must be configured with at least 32 characters");
  }
  return secret;
}

export function createAdminToken(admin) {
  return jwt.sign(
    {
      username: admin.username,
      role: "admin",
    },
    getJwtSecret(),
    {
      algorithm: "HS256",
      subject: String(admin.id),
      issuer: "tearflow-api",
      audience: "tearflow-admin",
      expiresIn: "1h",
    }
  );
}

export function requireAdmin(req, res, next) {
  let secret;
  try {
    secret = getJwtSecret();
  } catch {
    console.error("JWT_SECRET must be configured with at least 32 characters");
    return res.status(503).json({ message: "Admin authentication is unavailable" });
  }

  const authorization = req.get("authorization");
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({ message: "Admin login required" });
  }

  try {
    const admin = jwt.verify(token, secret, {
      algorithms: ["HS256"],
      issuer: "tearflow-api",
      audience: "tearflow-admin",
    });

    if (admin.role !== "admin" || !admin.sub) {
      return res.status(403).json({ message: "Admin access required" });
    }

    req.admin = admin;
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired login session" });
  }
}
