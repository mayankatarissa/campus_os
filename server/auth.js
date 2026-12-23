import { Router } from "express";
import bcrypt from "bcrypt";
import { rateLimit } from "express-rate-limit";
import { pool } from "./db.js";

export const authRouter = Router();

// Used when the email doesn't exist, so both cases take the same time
const fakeHash = await bcrypt.hash("not-a-real-password", 12);

const loginLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { error: "Too many attempts. Try again in 15 minutes." },
});

async function findActiveUser(id) {
  const [users] = await pool.query(
    "SELECT id, name, email FROM users WHERE id = ? AND is_active = TRUE",
    [id]
  );
  if (!users[0]) return null;
  const [roles] = await pool.query(
    "SELECT role, organization_id, school_id FROM user_roles WHERE user_id = ?",
    [id]
  );
  return { ...users[0], roles };
}

export async function requireLogin(req, res, next) {
  const user = req.session.userId && (await findActiveUser(req.session.userId));
  if (!user) return res.status(401).json({ error: "Please sign in" });
  req.user = user;
  next();
}

export function requireRole(...allowed) {
  return (req, res, next) => {
    if (!req.user.roles.some((r) => allowed.includes(r.role))) {
      return res.status(403).json({ error: "You don't have access" });
    }
    next();
  };
}

authRouter.post("/login", loginLimit, async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Enter your email and password" });
  }
  const [rows] = await pool.query(
    "SELECT id, password_hash, is_active FROM users WHERE email = ?",
    [email.trim()]
  );
  const found = rows[0];
  const passwordOk = await bcrypt.compare(password, found?.password_hash ?? fakeHash);
  if (!found || !passwordOk || !found.is_active) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  await new Promise((resolve, reject) =>
    req.session.regenerate((err) => (err ? reject(err) : resolve()))
  );
  req.session.userId = found.id;
  res.json(await findActiveUser(found.id));
});

authRouter.get("/me", requireLogin, (req, res) => res.json(req.user));

authRouter.post("/logout", (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie("campusos.sid");
    res.json({ message: "Signed out" });
  });
});