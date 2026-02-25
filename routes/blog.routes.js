const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blog.controller");

// Domain removed – all blogs global
router.get("/", blogController.getBlogs);
router.post("/", blogController.createBlog);
router.put("/:id", blogController.updateBlog);
router.delete("/:id", blogController.deleteBlog);

module.exports = router;