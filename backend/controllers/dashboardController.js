const User = require("../models/User");
const Product = require("../models/Product");
const Request = require("../models/Request");

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalProducts = await Product.countDocuments();
    const totalRequests = await Request.countDocuments();
    const pendingRequests = await Request.countDocuments({ status: "Pending" });

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalProducts,
        totalRequests,
        pendingRequests
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getDashboardStats };