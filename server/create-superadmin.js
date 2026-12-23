import bcrypt from "bcrypt";
import { pool } from "./db.js";

const [name, email, password] = process.argv.slice(2);
if (!name || !email || !password || password.length < 10) {
  console.log("Give a name, an email and a password of 10+ characters");
  process.exit(1);
}
const hash = await bcrypt.hash(password, 12);
const [result] = await pool.query(
  "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
  [name, email, hash]
);
await pool.query(
  "INSERT INTO user_roles (user_id, role) VALUES (?, 'superadmin')",
  [result.insertId]
);
console.log("Superadmin created");
await pool.end();