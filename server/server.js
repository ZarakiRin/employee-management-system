const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// routes
const authRoutes = require("./routes/auth");
console.log("authRoutes:", authRoutes);
// middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);

// test route
app.get("/", (req, res) => {
    res.send("EMP API is running");
});

app.listen(5000, () => {
    console.log("server running on port 5000");
});

app.get("/test", (req, res) => {
    res.send("API working");
});