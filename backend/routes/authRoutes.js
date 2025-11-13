// routes/authRoutes.js
const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");

const router = express.Router();

// Simple logger to verify route is hit
router.use((req, _res, next) => {
  console.log("[authRoutes]", req.method, req.originalUrl);
  next();
});

// REGISTER: POST /api/auth/register
router.post("/register", (req, res) => {
  const { name, email, password, age } = req.body || {};

  if (!name || !email || !password) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }

  const checkSql = "SELECT id FROM users WHERE email = ?";
  db.query(checkSql, [email], async (err, rows) => {
    if (err) {
      console.error("Error checking user:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (rows.length > 0) {
      return res.status(409).json({ message: "Email already registered" });
    }

    try {
      const hashedPassword = await bcrypt.hash(password, 10);

      const insertSql =
        "INSERT INTO users (name, email, password, age) VALUES (?, ?, ?, ?)";
      db.query(
        insertSql,
        [name, email, hashedPassword, age || null],
        (err2, result) => {
          if (err2) {
            console.error("Error inserting user:", err2);
            return res.status(500).json({ message: "Failed to create user" });
          }

          return res.status(201).json({
            message: "User registered successfully",
            user: {
              id: result.insertId,
              name,
              email,
              age: age || null
            }
          });
        }
      );
    } catch (hashErr) {
      console.error("Error hashing password:", hashErr);
      return res.status(500).json({ message: "Error processing password" });
    }
  });
});

// LOGIN: POST /api/auth/login
router.post("/login", (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required" });
  }

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, rows) => {
    if (err) {
      console.error("Error fetching user:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = rows[0];

    try {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      return res.json({
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          age: user.age
        }
      });
    } catch (compareErr) {
      console.error("Error comparing password:", compareErr);
      return res.status(500).json({ message: "Error checking password" });
    }
  });
});

module.exports = router;
