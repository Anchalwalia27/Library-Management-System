const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  author: {
    type: String,
    required: true,
  },

  serialNumber: {
    type: String,
    required: true,
    unique: true,
  },

  category: {
    type: String,
    required: true,
  },

  quantity: {
    type: Number,
    required: true,
  },

  available: {
    type: Number,
    required: true,
  },

  type: {
    type: String,
    enum: ["Book", "Movie"],
    default: "Book",
  },
});

module.exports = mongoose.model(
  "Book",
  bookSchema
);