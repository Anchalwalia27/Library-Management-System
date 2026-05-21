const express = require("express");

const {
  dashboardStats,
} = require(
  "../controllers/dashboardController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

router.get(
  "/stats",
  protect,
  dashboardStats
);

module.exports = router;