const Notice = require("../models/notice.model");
const sharp = require("sharp");

// Helper to resize Base64 image
async function resizeBase64(base64String) {
  if (!base64String) return "";
  const buffer = Buffer.from(
    base64String.replace(/^data:image\/\w+;base64,/, ""),
    "base64"
  );
  const resizedBuffer = await sharp(buffer)
    .resize(500, 300)
    .jpeg({ quality: 70 })
    .toBuffer();
  return `data:image/jpeg;base64,${resizedBuffer.toString("base64")}`;
}

// GET all notices
exports.getNotices = async (req, res) => {
  try {
    const notices = await Notice.find().sort({ date: -1 });
    res.json({ success: true, data: notices });
  } catch (err) {
    console.error("Get notices error:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// CREATE notice
exports.createNotice = async (req, res) => {
  try {
    const { date, title, description, coursename, class: className, semester, imageBase64 } = req.body;

    if (!date || !title || !description || !coursename || !className || !semester) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const image = imageBase64 ? await resizeBase64(imageBase64) : "";

    const notice = new Notice({
      date,
      title,
      description,
      coursename,
      class: className,
      semester,
      image,
    });

    await notice.save();
    res.status(201).json({ success: true, message: "Notice created", data: notice });
  } catch (err) {
    console.error("Create notice error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// UPDATE notice
exports.updateNotice = async (req, res) => {
  try {
    const { date, title, description, coursename, class: className, semester, imageBase64 } = req.body;

    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: "Notice not found" });

    notice.date = date || notice.date;
    notice.title = title || notice.title;
    notice.description = description || notice.description;
    notice.coursename = coursename || notice.coursename;
    notice.class = className || notice.class;
    notice.semester = semester || notice.semester;

    if (imageBase64) notice.image = await resizeBase64(imageBase64);

    await notice.save();
    res.json({ success: true, message: "Notice updated", data: notice });
  } catch (err) {
    console.error("Update notice error:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// DELETE notice
exports.deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) return res.status(404).json({ success: false, message: "Notice not found" });

    res.json({ success: true, message: "Notice deleted successfully" });
  } catch (err) {
    console.error("Delete notice error:", err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};