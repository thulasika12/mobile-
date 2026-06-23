const Request = require("../models/Request");
const Cart = require("../models/Cart");

const createRequest = async (req, res) => {
  try {
    const { note } = req.body;

    const cartItems = await Cart.find({ user: req.user._id }).populate("product");

    if (!cartItems.length) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty"
      });
    }

    const items = cartItems.map((item) => ({
      product: item.product._id,
      quantity: item.quantity
    }));

    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );

    const request = await Request.create({
      user: req.user._id,
      items,
      totalAmount,
      note: note || ""
    });

    await Cart.deleteMany({ user: req.user._id });

    res.status(201).json({
      success: true,
      message: "Request sent successfully",
      request
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ user: req.user._id })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const getAllRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate("user", "name email phone")
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

const updateRequestStatus = async (req, res) => {
  try {
    const { status, adminMessage } = req.body;

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }

    request.status = status || request.status;
    request.adminMessage = adminMessage || request.adminMessage;
    await request.save();

    res.status(200).json({
      success: true,
      message: "Request status updated",
      request
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  updateRequestStatus
};