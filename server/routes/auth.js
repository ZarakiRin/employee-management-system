const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { sql, poolPromise } = require("../config/db");
require("dotenv").config();

// LOGIN
router.post("/login", async (req, res) => {
    const { username, password } = req.body;

    try {
        const pool = await poolPromise;

        const result = await pool.request()
            .input("username", sql.VarChar, username)
            .query("SELECT * FROM users WHERE username = @username");

        const user = result.recordset[0];

        if (!user) {
            return res.status(401).json({ message: "invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "invalid credentials" });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ token });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;