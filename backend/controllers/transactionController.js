const Transaction =
  require("../models/Transaction");

const Book =
  require("../models/Book");

// ISSUE BOOK
const issueBook = async (
  req,
  res
) => {

  try {

    const {
      member,
      bookId,
      issueDate,
      returnDate,
      remarks,
    } = req.body;

    // Validation
    if (
      !member ||
      !bookId ||
      !issueDate ||
      !returnDate ||
      !remarks
    ) {

      return res.status(400).json({
        message:
          "All fields mandatory",
      });

    }

    const book =
      await Book.findById(
        bookId
      );

    if (!book) {

      return res.status(404).json({
        message:
          "Book not found",
      });

    }

    if (book.available <= 0) {

      return res.status(400).json({
        message:
          "Book unavailable",
      });

    }

    // DATE VALIDATION
    const today = new Date();

    if (
      new Date(issueDate) <
      today.setHours(0, 0, 0, 0)
    ) {

      return res.status(400).json({
        message:
          "Issue date cannot be before today",
      });

    }

    // Max 15 days
    const issue =
      new Date(issueDate);

    const maxDate =
      new Date(issue);

    maxDate.setDate(
      issue.getDate() + 15
    );

    if (
      new Date(returnDate) >
      maxDate
    ) {

      return res.status(400).json({
        message:
          "Return date max 15 days",
      });

    }

    // CREATE TRANSACTION
    const transaction =
      await Transaction.create({
        member,
        book: book._id,
        author: book.author,
        issueDate,
        returnDate,
        remarks,
      });

    // UPDATE BOOK STOCK
    book.available -= 1;

    await book.save();

    res.status(201).json(
      transaction
    );

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};
const returnBook = async (
  req,
  res
) => {

  try {

    const {
      transactionId,
      actualReturnDate,
      finePaid,
    } = req.body;

    const transaction =
      await Transaction.findById(
        transactionId
      ).populate("book");

    if (!transaction) {

      return res.status(404).json({
        message:
          "Transaction not found",
      });

    }

    // Already returned
    if (
      transaction.status ===
      "Returned"
    ) {

      return res.status(400).json({
        message:
          "Book already returned",
      });

    }

    const returnDate =
      new Date(
        transaction.returnDate
      );

    const actualDate =
      new Date(actualReturnDate);

    // FINE CALCULATION
    let fine = 0;

    if (actualDate > returnDate) {

      const lateDays =
        Math.ceil(
          (
            actualDate -
            returnDate
          ) /
          (
            1000 *
            60 *
            60 *
            24
          )
        );

      fine = lateDays * 10;
    }

    // Fine validation
    if (
      fine > 0 &&
      finePaid !== true
    ) {

      return res.status(400).json({
        message:
          "Fine payment mandatory",
      });

    }

    transaction.actualReturnDate =
      actualReturnDate;

    transaction.fine = fine;

    transaction.finePaid =
      finePaid;

    transaction.status =
      "Returned";

    await transaction.save();

    // Increase availability
    const book =
      await Book.findById(
        transaction.book._id
      );

    book.available += 1;

    await book.save();

    res.status(200).json({
      message:
        "Book returned successfully",
      fine,
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }
};
// GET TRANSACTIONS
const getTransactions =
  async (req, res) => {

    try {

      const transactions =
        await Transaction.find()
          .populate("book");

      res.status(200).json(
        transactions
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }
  };

module.exports = {
  issueBook,
  getTransactions,
  returnBook,
};