
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "MAVIN",
    message: "Welcome to MAVIN Social Network!",
    status: "running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "MAVIN server is healthy"
  });
});

app.get("/api/db-health", async (req, res) => {
  if (!process.env.DATABASE_URL) {
    return res.status(503).json({
      success: false,
      message: "Database URL is not configured"
    });
  }

  try {
    await pool.query("SELECT NOW()");
    res.json({
      success: true,
      message: "MAVIN database connected"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`MAVIN server running on port ${PORT}`);
});
