const Placement = require("../models/placement.model");
const sharp = require("sharp");

/* ================= IMAGE RESIZER ================= */
async function resizeBase64(base64String) {
  if (!base64String) return "";

  const buffer = Buffer.from(
    base64String.replace(/^data:image\/\w+;base64,/, ""),
    "base64"
  );

  const resizedBuffer = await sharp(buffer)
    .resize(300, 300)
    .jpeg({ quality: 70 })
    .toBuffer();

  return `data:image/jpeg;base64,${resizedBuffer.toString("base64")}`;
}

/* ================= SERVICE FUNCTIONS ================= */
async function getAllPlacements() {
  return Placement.find({});
}

async function getPlacementById(id) {
  return Placement.findById(id);
}

async function createPlacement(data) {
  if (data.imageBase64) {
    data.image = await resizeBase64(data.imageBase64);
  }

  const placement = new Placement({
    name: data.name,
    college: data.college,
    company: data.company,
    position: data.position,
    packageAmount: data.packageAmount,
    image: data.image,
  });

  return placement.save();
}

async function updatePlacement(id, data) {
  const placement = await Placement.findById(id);
  if (!placement) return null;

  placement.name = data.name || placement.name;
  placement.college = data.college || placement.college;
  placement.company = data.company || placement.company;
  placement.position = data.position || placement.position;
  placement.packageAmount =
    data.packageAmount !== undefined ? data.packageAmount : placement.packageAmount;

  if (data.imageBase64) {
    placement.image = await resizeBase64(data.imageBase64);
  }

  return placement.save();
}

async function deletePlacement(id) {
  const placement = await Placement.findById(id);
  if (!placement) return null;

  await placement.deleteOne();
  return placement;
}

module.exports = {
  getAllPlacements,
  getPlacementById,
  createPlacement,
  updatePlacement,
  deletePlacement,
};