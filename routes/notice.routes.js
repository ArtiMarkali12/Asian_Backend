const express = require("express");
const router = express.Router();
const noticeController = require("../controllers/notice.controller");

// GET all notices
router.get("/", noticeController.getNotices);

// CREATE a new notice
router.post("/", noticeController.createNotice);

// UPDATE a notice by ID
router.put("/:id", noticeController.updateNotice);

// DELETE a notice by ID
router.delete("/:id", noticeController.deleteNotice);

module.exports = router;