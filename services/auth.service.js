const Admin = require("../models/admin.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.registerAdmin = async (data) => {
  const { name, email, mobile, password, confirmPassword } = data;

  // ✅ Check if all fields are present
  if (!name || !email || !mobile || !password || !confirmPassword) {
    throw new Error("All fields are required");
  }

  // ✅ Check password match
  if (password !== confirmPassword) {
    throw new Error("Passwords do not match");
  }

  // ✅ Check if admin already exists
  const existing = await Admin.findOne({ email });
  if (existing) throw new Error("Admin already exists");

  // ✅ Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // ✅ Create admin
  const admin = await Admin.create({
    name,
    email,
    mobile,
    password: hashedPassword
  });

  return admin;
};

exports.loginAdmin = async (data) => {
  const { email, password } = data;

  const admin = await Admin.findOne({ email });
  if (!admin) throw new Error("Invalid credentials");

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { id: admin._id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { admin, token };
};