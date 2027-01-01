
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
require("dotenv").config();

router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                message: "Username and password are required."
            });
        }

        const usernameOK = username === process.env.ADMIN_USERNAME;

        const passwordOK = process.env.ADMIN_PASSWORD_HASH
            ? await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH)
            : password === process.env.ADMIN_PASSWORD;

        if (!usernameOK || !passwordOK) {
            return res.status(401).json({
                message: "Invalid username or password."
            });
        }

        const token = jwt.sign(
            { username },
            process.env.JWT_SECRET,
            { expiresIn: "8h" }
        );

        res.json({
            message: "Login successful!",
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Login failed."
        });
    }
});

module.exports = router;

