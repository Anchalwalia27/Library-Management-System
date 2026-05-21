const express = require("express");

const {
  addMember,
  getMembers,
  extendMembership,
  cancelMembership,
} = require(
  "../controllers/memberController"
);

const {
  protect,
  adminOnly,
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

router.get(
  "/",
  protect,
  getMembers
);

router.post(
  "/",
  protect,
  adminOnly,
  addMember
);

router.put(
  "/extend/:id",
  protect,
  adminOnly,
  extendMembership
);

router.put(
  "/cancel/:id",
  protect,
  adminOnly,
  cancelMembership
);

module.exports = router;