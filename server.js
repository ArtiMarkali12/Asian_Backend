const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());

// Increase payload limit to support Base64 images
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/blogs", require("./routes/blog.routes"));
app.use("/api/notices", require("./routes/notice.routes"));
app.use("/api/nss", require("./routes/nss.routes"));
app.use("/api/placements", require("./routes/placement.routes"));
app.use("/api/gallery", require("./routes/gallery.routes"));
app.use("/api/news", require("./routes/news.routes"));


app.get("/", (req, res) => {
  res.send("Server is running");
});



// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});