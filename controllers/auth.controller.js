const authService = require("../services/auth.service");

exports.register = async (req, res) => {
  try {
    const admin = await authService.registerAdmin(req.body);

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      data: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        mobile: admin.mobile   // ✅ add mobile here
      }
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { admin, token } = await authService.loginAdmin(req.body);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        mobile: admin.mobile, // ✅ optional, if you want to return mobile on login
        token: token
      }
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};