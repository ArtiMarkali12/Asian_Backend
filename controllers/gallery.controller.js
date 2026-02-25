const galleryService = require("../services/gallery.service");

/* CREATE */
exports.createGallery = async (req, res) => {
  try {
    const { title, description, date, image } = req.body;

    if (!title || !description || !date || !image) {
      return res.status(400).json({
        success: false,
        message: "All fields including image are required",
      });
    }

    const gallery = await galleryService.createGallery({
      title,
      description,
      date,
      image,
    });

    res.status(201).json({ success: true, data: gallery });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* GET ALL */
exports.getAllGallery = async (req, res) => {
  try {
    const data = await galleryService.getAllGallery();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* GET BY ID */
exports.getGalleryById = async (req, res) => {
  try {
    const gallery = await galleryService.getGalleryById(req.params.id);

    if (!gallery) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found",
      });
    }

    res.status(200).json({ success: true, data: gallery });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* UPDATE */
exports.updateGallery = async (req, res) => {
  try {
    const updated = await galleryService.updateGallery(
      req.params.id,
      req.body
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found",
      });
    }

    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

/* DELETE */
exports.deleteGallery = async (req, res) => {
  try {
    const deleted = await galleryService.deleteGallery(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Gallery item not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};