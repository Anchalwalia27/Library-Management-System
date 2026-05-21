const mongoose = require("mongoose");

const memberSchema =
  new mongoose.Schema(
    {
      membershipNumber: {
        type: String,
        required: true,
        unique: true,
      },

      name: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        required: true,
      },

      membershipType: {
        type: String,
        enum: [
          "6 Months",
          "1 Year",
          "2 Years",
        ],
        default: "6 Months",
      },

      expiryDate: {
        type: Date,
        required: true,
      },

      status: {
        type: String,
        enum: [
          "Active",
          "Cancelled",
        ],
        default: "Active",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Member",
    memberSchema
  );