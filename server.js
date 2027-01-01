require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const postRoutes = require("./routes/postRoutes");
const messageRoutes = require("./routes/messageRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use("/api/posts", postRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/auth", authRoutes);
app.get("/", (req, res) => res.send("Personal Portfolio Backend is Running!"));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server error. Please try again." });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)))
  .catch(error => { console.error("Database connection failed:", error.message); process.exit(1); });
