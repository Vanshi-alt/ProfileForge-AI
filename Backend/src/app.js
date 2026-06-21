const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const aiRoutes = require("./routes/aiRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/profile", aiRoutes);

// Root Endpoint
app.get("/", (req, res) => {
  res.json({ message: "ProfileForge AI API is active", version: "1.0.0" });
});

module.exports = app;