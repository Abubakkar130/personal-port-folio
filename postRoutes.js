const router = require("express").Router();
const Post = require("../models/Post");
const protect = require("../middleware/auth");

router.get("/", async (req, res) => {
  try { res.json(await Post.find().sort({ createdAt: -1 })); }
  catch { res.status(500).json({ message: "Could not fetch posts." }); }
});
router.post("/", protect, async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ message: "Title and content are required." });
    const post = await Post.create({ title, content });
    res.status(201).json(post);
  } catch { res.status(500).json({ message: "Could not create post." }); }
});
router.delete("/:id", protect, async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found." });
    res.json({ message: "Post deleted." });
  } catch { res.status(400).json({ message: "Invalid post ID." }); }
});
module.exports = router;
