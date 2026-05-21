const Book = require("../models/Book");
// ADD BOOK
const addBook = async (req, res) => {

  try {

    const {
      title,
      author,
      serialNumber,
      category,
      quantity,
      type,
    } = req.body;

    // Validation
    if (
      !title ||
      !author ||
      !serialNumber ||
      !category ||
      !quantity
    ) {

      return res.status(400).json({
        message: "All fields are mandatory",
      });

    }

    const existingBook =
      await Book.findOne({
        serialNumber,
      });

    if (existingBook) {

      return res.status(400).json({
        message: "Serial Number already exists",
      });

    }

    const book = await Book.create({
      title,
      author,
      serialNumber,
      category,
      quantity,
      available: quantity,
      type,
    });

    res.status(201).json(book);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// GET ALL BOOKS
const getBooks = async (req, res) => {

  try {

    const books = await Book.find();

    res.status(200).json(books);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// UPDATE BOOK
const updateBook = async (req, res) => {

  try {

    const updatedBook =
      await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.status(200).json(updatedBook);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// DELETE BOOK
const deleteBook = async (req, res) => {

  try {

    await Book.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "Book deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
  addBook,
  getBooks,
  updateBook,
  deleteBook,
};