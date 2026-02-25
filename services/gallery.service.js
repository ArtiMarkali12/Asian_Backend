const Gallery = require("../models/gallery.model");

/* CREATE */
exports.createGallery = async (data) => {
  const gallery = new Gallery(data);
  return await gallery.save();
};

/* GET ALL */
exports.getAllGallery = async () => {
  return await Gallery.find().sort({ date: -1 });
};

/* GET BY ID */
exports.getGalleryById = async (id) => {
  return await Gallery.findById(id);
};

/* UPDATE */
exports.updateGallery = async (id, data) => {
  return await Gallery.findByIdAndUpdate(id, data, { new: true });
};

/* DELETE */
exports.deleteGallery = async (id) => {
  return await Gallery.findByIdAndDelete(id);
};