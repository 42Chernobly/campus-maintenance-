// Run once with: npm run db:setup
// Creates the records table if needed and inserts the seed records only when the table is empty.
const fs = require("fs");
const path = require("path");
const pool = require("../db");

async function main() {
  const schema = fs.readFileSync(path.join(__dirname, "..", "schema.sql"), "utf8");
  const seed = fs.readFileSync(path.join(__dirname, "..", "seed.sql"), "utf8");

  await pool.query(schema);
  console.log("Table 'records' is ready.");

  const { rows } = await pool.query("SELECT COUNT(*)::int AS total FROM records");
  if (rows[0].total === 0) {
    await pool.query(seed);
    console.log("Inserted the seed records.");
  } else {
    console.log(`Table already has ${rows[0].total} record(s). Seed skipped.`);
  }
}

main()
  .catch((error) => {
    console.error("Database setup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
