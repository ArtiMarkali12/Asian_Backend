const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    coursename: { type: String, required: true },
    class: { type: String, required: true },
    semester: { type: String, required: true },
    image: { type: String }, // optional
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notice", noticeSchema);