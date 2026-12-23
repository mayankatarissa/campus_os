import express from "express";
import session from "express-session";
import MySQLStoreFactory from "express-mysql-session";
import { pool } from "./db.js";
import { authRouter, requireLogin, requireRole } from "./auth.js";

if (!process.env.SESSION_SECRET) throw new Error("SESSION_SECRET is missing in .env");

const MySQLStore = MySQLStoreFactory(session);
const app = express();
app.use(express.json());
app.use(
  session({
    name: "campusos.sid",
    secret: process.env.SESSION_SECRET,
    store: new MySQLStore({}, pool),
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 8 * 60 * 60 * 1000,
    },
  })
);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRouter);

// Temporary: only for testing roles
app.get("/api/test/principal", requireLogin, requireRole("principal"), (req, res) => {
  res.json({ message: "You are a principal" });
});

app.listen(5000, () => console.log("Server running on port 5000"));