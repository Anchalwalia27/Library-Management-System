const express = require("express");

const {
  addBook,
  getBooks,
  updateBook,
  deleteBook,
} = require(
  "../controllers/bookController"
);

const {
  protect,
  adminOnly,
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

// ALL USERS
router.get(
  "/",
  protect,
  getBooks
);

// ADMIN ONLY
router.post(
  "/",
  protect,
  adminOnly,
  addBook
);

router.put(
  "/:id",
  protect,
  adminOnly,
  updateBook
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteBook
);

module.exports = router;