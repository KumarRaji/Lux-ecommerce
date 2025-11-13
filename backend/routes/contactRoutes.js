// routes/contactRoutes.js
const express = require("express");
const db = require("../db");

const router = express.Router();

// Extra logger so we know if this file is really used
router.use((req, _res, next) => {
  console.log("[CONTACT ROUTER]", req.method, req.originalUrl);
  next();
});

// POST /api/contact  → save contact form
router.post("/", (req, res) => {
  const { name, email, phone, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res
      .status(400)
      .json({ message: "Name, email, subject and message are required" });
  }

  const sql = `
    INSERT INTO contact_messages (name, email, phone, subject, message)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, email, phone || null, subject, message], (err, result) => {
    if (err) {
      console.error("Error saving contact message:", err);
      return res.status(500).json({ message: "Failed to save message" });
    }

    return res.status(201).json({
      message: "Message received successfully",
      id: result.insertId,
    });
  });
});

module.exports = router;
