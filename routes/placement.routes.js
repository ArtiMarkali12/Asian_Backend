const express = require("express");
const router = express.Router();
const placementController = require("../controllers/placement.controller");

/* ================= ROUTES ================= */
router.get("/", placementController.getAll);
router.get("/:id", placementController.getById);
router.post("/", placementController.create);
router.put("/:id", placementController.update);
router.delete("/:id", placementController.remove);

module.exports = router;