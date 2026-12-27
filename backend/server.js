
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to EcoPick Backend!");
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "EcoPick Backend is running successfully!"
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`EcoPick server running on port ${PORT}`);
});