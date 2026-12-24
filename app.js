const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

// Use Render's DATABASE_URL when deployed.
// Continue using individual DB variables for local Docker.
const pool = new Pool(
  process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL
      }
    : {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        port: 5432
      }
);
// Version 1.1: Harmless change to verify automatic deployment.
app.get("/", (req, res) => {
  res.json({
    message: "Node API is working!",
    version: "1.1"
  });
});

// HEALTH CHECK ENDPOINT
// Used by deployment platforms to verify that the
// API and PostgreSQL database are working correctly.

app.get("/health", async (req, res) => {
  try {
    // Execute a simple query to verify database connectivity.
    await pool.query("SELECT 1");

    // Return HTTP 200 if the database is reachable.
    res.status(200).json({
      status: "ok",
      database: "connected"
    });

  } catch (error) {
    // Log the error for troubleshooting.
    console.error("Health check failed:", error);

    // Return HTTP 503 if the database is unavailable.
    res.status(503).json({
      status: "unhealthy",
      database: "disconnected"
    });
  }
});

app.get("/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM users ORDER BY id"
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/users", async (req, res) => {
  const { name } = req.body || {};

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      error: "Valid name required"
    });
  }

  try {
    const result = await pool.query(
      "INSERT INTO users (name) VALUES ($1) RETURNING *",
      [name.trim()]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Database error" });
  }
});

async function start() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      )
    `);

  // Use the port assigned by the hosting platform.
// Default to port 3000 for local development.
const PORT = process.env.PORT || 3000;

// Listen on all network interfaces so the API
// can receive requests inside Docker and in the cloud.
app.listen(PORT, "0.0.0.0", () => {
  console.log(`API running on port ${PORT}`);
});
  } catch (error) {
    console.error("Database initialization failed:", error);
    process.exit(1);
  }
}

// Start the server only when this file is executed directly.
// When Jest imports app.js, the server will not start.
if (require.main === module) {
  start();
}

// Export the Express application for automated testing.
module.exports = app;