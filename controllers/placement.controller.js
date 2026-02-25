const placementService = require("../services/placement.service");

/* ================= CONTROLLER FUNCTIONS ================= */
async function getAll(req, res) {
  try {
    const placements = await placementService.getAllPlacements();
    res.json({ success: true, data: placements });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

async function getById(req, res) {
  try {
    const placement = await placementService.getPlacementById(req.params.id);
    if (!placement) return res.status(404).json({ success: false, message: "Placement not found" });

    res.json({ success: true, data: placement });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

async function create(req, res) {
  try {
    const { name, college, company, position, packageAmount, imageBase64 } = req.body;

    if (!name || !college || !company || !position) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const placement = await placementService.createPlacement({
      name,
      college,
      company,
      position,
      packageAmount,
      imageBase64,
    });

    res.status(201).json({ success: true, data: placement });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

async function update(req, res) {
  try {
    const { name, college, company, position, packageAmount, imageBase64 } = req.body;

    const updated = await placementService.updatePlacement(req.params.id, {
      name,
      college,
      company,
      position,
      packageAmount,
      imageBase64,
    });

    if (!updated) return res.status(404).json({ success: false, message: "Placement not found" });

    res.json({ success: true, data: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

async function remove(req, res) {
  try {
    const deleted = await placementService.deletePlacement(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: "Placement not found" });

    res.json({ success: true, message: "Placement deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};