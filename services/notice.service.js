const Notice = require("../models/notice.model");

exports.getAllNotices = async () => {
  return await Notice.find().sort({ createdAt: -1 });
};

exports.getNoticeById = async (id) => {
  return await Notice.findById(id);
};

exports.createNotice = async (data) => {
  const notice = await Notice.create(data);
  return notice;
};

exports.updateNotice = async (id, data) => {
  return await Notice.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteNotice = async (id) => {
  return await Notice.findByIdAndDelete(id);
};
