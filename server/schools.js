import { Router } from "express";
import { pool } from "./db.js";
import { requireLogin, requireRole } from "./auth.js";

export const schoolsRouter = Router();

// Every route in this file is only for a signed-in superadmin
schoolsRouter.use(requireLogin, requireRole("superadmin"));

function cleanName(value) {
  if (typeof value !== "string") return null;
  const name = value.trim();
  return name.length >= 2 && name.length <= 150 ? name : null;
}

schoolsRouter.get("/organizations", async (req, res) => {
  const [rows] = await pool.query("SELECT id, name FROM organizations ORDER BY name");
  res.json(rows);
});

schoolsRouter.post("/organizations", async (req, res) => {
  const name = cleanName(req.body?.name);
  if (!name) return res.status(400).json({ error: "Enter a name of 2 to 150 characters" });
  const [same] = await pool.query("SELECT id FROM organizations WHERE name = ?", [name]);
  if (same[0]) return res.status(409).json({ error: "This organization already exists" });
  const [result] = await pool.query("INSERT INTO organizations (name) VALUES (?)", [name]);
  res.status(201).json({ id: result.insertId, name });
});

schoolsRouter.get("/schools", async (req, res) => {
  const [rows] = await pool.query(
    `SELECT schools.id, schools.name, organizations.name AS organization
     FROM schools
     JOIN organizations ON organizations.id = schools.organization_id
     ORDER BY organizations.name, schools.name`
  );
  res.json(rows);
});

schoolsRouter.post("/schools", async (req, res) => {
  const name = cleanName(req.body?.name);
  const organizationId = Number(req.body?.organizationId);
  if (!name) return res.status(400).json({ error: "Enter a name of 2 to 150 characters" });
  if (!Number.isInteger(organizationId) || organizationId < 1) {
    return res.status(400).json({ error: "Choose an organization" });
  }
  const [orgs] = await pool.query("SELECT name FROM organizations WHERE id = ?", [organizationId]);
  if (!orgs[0]) return res.status(400).json({ error: "Choose an organization" });
  const [same] = await pool.query(
    "SELECT id FROM schools WHERE organization_id = ? AND name = ?",
    [organizationId, name]
  );
  if (same[0]) return res.status(409).json({ error: "This organization already has that school" });
  const [result] = await pool.query(
    "INSERT INTO schools (organization_id, name) VALUES (?, ?)",
    [organizationId, name]
  );
  res.status(201).json({ id: result.insertId, name, organization: orgs[0].name });
});
