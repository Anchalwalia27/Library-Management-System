const mongoose = require("mongoose");

const transactionSchema =
  new mongoose.Schema(
    {
      member: {
        type: String,
        required: true,
      },

      book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
      },

      author: {
        type: String,
      },

      issueDate: {
        type: Date,
        required: true,
      },

      returnDate: {
        type: Date,
        required: true,
      },

      actualReturnDate: {
        type: Date,
      },

      fine: {
        type: Number,
        default: 0,
      },

      finePaid: {
        type: Boolean,
        default: false,
      },

      remarks: {
        type: String,
        required: true,
      },

      status: {
        type: String,
        enum: [
          "Issued",
          "Returned",
        ],
        default: "Issued",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Transaction",
    transactionSchema
  );