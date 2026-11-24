const router = require("express").Router();
const pool = require("../db");

const STATUSES = ["Pending", "In progress", "Completed"];
const MAX_ID = 2147483647; // largest value of a PostgreSQL integer id
const COLUMNS = "id, title, category, description, status";

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

// The id must be a positive whole number written with digits only.
function parseId(value) {
  if (!/^[1-9]\d*$/.test(value)) {
    throw new HttpError(400, "Id must be a positive whole number.");
  }
  const id = Number(value);
  // Valid but too large to exist in the database.
  return id > MAX_ID ? null : id;
}

// Checks the four editable fields. Any client-supplied id is ignored.
function validateBody(body) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    throw new HttpError(400, "Request body must be a JSON object with title, category, description and status.");
  }
  for (const field of ["title", "category", "description", "status"]) {
    if (typeof body[field] !== "string") {
      throw new HttpError(400, `${field[0].toUpperCase()}${field.slice(1)} is required and must be text.`);
    }
  }
  const title = body.title.trim();
  const category = body.category.trim();
  const description = body.description.trim();
  const status = body.status.trim();

  if (title.length < 3 || title.length > 80) {
    throw new HttpError(400, "Title must have 3 to 80 characters.");
  }
  if (category.length < 2 || category.length > 40) {
    throw new HttpError(400, "Category must have 2 to 40 characters.");
  }
  if (description.length < 5 || description.length > 300) {
    throw new HttpError(400, "Description must have 5 to 300 characters.");
  }
  if (!STATUSES.includes(status)) {
    throw new HttpError(400, "Status must be Pending, In progress or Completed.");
  }
  return { title, category, description, status };
}

const notFound = () => new HttpError(404, "Record not found.");

router.get("/", async (req, res, next) => {
  try {
    const result = await pool.query(`SELECT ${COLUMNS} FROM records ORDER BY id`);
    res.status(200).json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) throw notFound();
    const result = await pool.query(`SELECT ${COLUMNS} FROM records WHERE id = $1`, [id]);
    if (result.rowCount === 0) throw notFound();
    res.status(200).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, category, description, status } = validateBody(req.body);
    const result = await pool.query(
      "INSERT INTO records (title, category, description, status) " +
      "VALUES ($1, $2, $3, $4) RETURNING *",
      [title, category, description, status]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    const { title, category, description, status } = validateBody(req.body);
    if (id === null) throw notFound();
    const result = await pool.query(
      "UPDATE records SET title = $1, category = $2, description = $3, status = $4 " +
      "WHERE id = $5 RETURNING *",
      [title, category, description, status, id]
    );
    if (result.rowCount === 0) throw notFound();
    res.status(200).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) throw notFound();
    const result = await pool.query("DELETE FROM records WHERE id = $1 RETURNING id", [id]);
    if (result.rowCount === 0) throw notFound();
    res.status(200).json({ message: "Record deleted." });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
