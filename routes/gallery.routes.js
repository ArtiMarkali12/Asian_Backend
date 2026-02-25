const express = require("express");
const router = express.Router();
const galleryController = require("../controllers/gallery.controller");

router.post("/", galleryController.createGallery);
router.get("/", galleryController.getAllGallery);
router.get("/:id", galleryController.getGalleryById);
router.put("/:id", galleryController.updateGallery);
router.delete("/:id", galleryController.deleteGallery);

module.exports = router;