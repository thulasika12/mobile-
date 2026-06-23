const express = require("express");
const {
  createRequest,
  getMyRequests,
  getAllRequests,
  updateRequestStatus
} = require("../controllers/requestController");
const { protect } = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", protect, createRequest);
router.get("/my", protect, getMyRequests);
router.get("/", protect, adminOnly, getAllRequests);
router.put("/:id/status", protect, adminOnly, updateRequestStatus);

module.exports = router;