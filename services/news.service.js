const News = require("../models/news.model");

exports.createNews = async (data) => {
  const news = new News(data);
  return await news.save();
};

exports.getAllNews = async () => {
  return await News.find().sort({ date: -1 });
};

exports.getNewsById = async (id) => {
  return await News.findById(id);
};

exports.updateNews = async (id, data) => {
  return await News.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteNews = async (id) => {
  return await News.findByIdAndDelete(id);
};