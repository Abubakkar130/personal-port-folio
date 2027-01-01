
const express = require("express");
const router = express.Router();
const Message = require("../models/Message");

// Contact Form API
router.post("/", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                message: "Please fill in every field."
            });
        }

        const saved = await Message.create({
            name,
            email,
            message
        });

        res.status(201).json({
            message: "Message received successfully!",
            id: saved._id
        });

    } catch (error) {
        console.log("Contact Form Error:", error);

        res.status(500).json({
            message: "Could not save your message."
        });
    }
});

module.exports = router;
