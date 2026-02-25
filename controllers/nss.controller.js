const nssService = require("../services/nss.service");

/* ================= CREATE ================= */
exports.createNSS = async (req, res) => {
  try {
    const { title, description, date, image } = req.body;

    if (!title || !description || !date || !image) {
      return res.status(400).json({
        success: false,
        message: "All fields including image are required",
      });
    }

    const nss = await nssService.createNSS({
      title,
      description,
      date,
      image,
    });

    res.status(201).json({
      success: true,
      data: nss,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET ALL ================= */
exports.getAllNSS = async (req, res) => {
  try {
    const data = await nssService.getAllNSS();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= GET BY ID ================= */
exports.getNSSById = async (req, res) => {
  try {
    const nss = await nssService.getNSSById(req.params.id);

    if (!nss) {
      return res.status(404).json({
        success: false,
        message: "NSS not found",
      });
    }

    res.status(200).json({
      success: true,
      data: nss,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= UPDATE ================= */
exports.updateNSS = async (req, res) => {
  try {
    const updated = await nssService.updateNSS(
      req.params.id,
      req.body
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "NSS not found",
      });
    }

    res.status(200).json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= DELETE ================= */
exports.deleteNSS = async (req, res) => {
  try {
    const deleted = await nssService.deleteNSS(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "NSS not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "NSS deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};