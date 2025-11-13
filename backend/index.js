// index.js
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

// Simple logger: you MUST see this for every request
app.use((req, _res, next) => {
  console.log("[INDEX]", req.method, req.url);
  next();
});

// Middlewares
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);       // /api/auth/register , /api/auth/login
app.use("/api/contact", contactRoutes); // /api/contact  (POST)

// Health check
app.get("/", (_req, res) => {
  res.send("LuxeLane Users API is running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log("====================================================");
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log("Using routes from:", __filename);
  console.log("====================================================");
});
