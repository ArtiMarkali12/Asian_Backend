const Blog = require("../models/blog.model");
const sharp = require("sharp");

// Helper to resize Base64 image
async function resizeBase64(base64String) {
  if (!base64String) return "";
  const buffer = Buffer.from(
    base64String.replace(/^data:image\/\w+;base64,/, ""),
    "base64"
  );
  const resizedBuffer = await sharp(buffer)
    .resize(500, 300)
    .jpeg({ quality: 70 })
    .toBuffer();
  return `data:image/jpeg;base64,${resizedBuffer.toString("base64")}`;
}

// GET all blogs
exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// CREATE blog
exports.createBlog = async (req, res) => {
  try {
    const { title, author, paragraphs, publishedAt, imageBase64 } = req.body;

    if (!title || !author || !paragraphs || !publishedAt) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const image = imageBase64 ? await resizeBase64(imageBase64) : "";

    const blog = new Blog({ title, author, paragraphs, publishedAt, image });
    await blog.save();

    res.status(201).json({ success: true, data: blog });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// UPDATE blog
exports.updateBlog = async (req, res) => {
  try {
    const { title, author, paragraphs, publishedAt, imageBase64 } = req.body;

    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    blog.title = title || blog.title;
    blog.author = author || blog.author;
    blog.paragraphs = paragraphs || blog.paragraphs;
    blog.publishedAt = publishedAt || blog.publishedAt;

    if (imageBase64) blog.image = await resizeBase64(imageBase64);

    await blog.save();
    res.json({ success: true, data: blog });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// DELETE blog
exports.deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: "Blog not found" });

    res.json({ success: true, message: "Blog deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};