const express = require("express");

const {
  issueBook,
  getTransactions,returnBook
} = require(
  "../controllers/transactionController"
);

const {
  protect,
} = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

router.post(
  "/issue",
  protect,
  issueBook
);

router.get(
  "/",
  protect,
  getTransactions
);

router.put(
  "/return",
  protect,
  returnBook
);
module.exports = router;