// db.js
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",          // default MySQL user
  password: "root",      // 🔐 your DB password
  database: "LuxeLanedb" // 🔐 your DB name
});

// Optional: just to confirm on startup
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ Error connecting to MySQL:", err.message);
  } else {
    console.log("✅ Connected to MySQL LuxeLanedb");
    connection.release();
  }
});

module.exports = pool;
