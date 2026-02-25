const NSS = require("../models/nss.model");

/* ================= CREATE ================= */
exports.createNSS = async (data) => {
  const nss = new NSS(data);
  return await nss.save();
};

/* ================= GET ALL ================= */
exports.getAllNSS = async () => {
  return await NSS.find().sort({ date: -1 });
};

/* ================= GET BY ID ================= */
exports.getNSSById = async (id) => {
  return await NSS.findById(id);
};

/* ================= UPDATE ================= */
exports.updateNSS = async (id, data) => {
  return await NSS.findByIdAndUpdate(id, data, { new: true });
};

/* ================= DELETE ================= */
exports.deleteNSS = async (id) => {
  return await NSS.findByIdAndDelete(id);
};