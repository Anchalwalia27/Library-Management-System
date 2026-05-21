const Book =
require("../models/Book");

const Member =
require("../models/Member");

const Transaction =
require("../models/Transaction");

const dashboardStats =
async (req, res) => {

  try {

    const totalBooks =
      await Book.countDocuments();

    const availableBooks =
      await Book.aggregate([
        {
          $group: {
            _id: null,
            total: {
              $sum: "$available",
            },
          },
        },
      ]);

    const issuedBooks =
      await Transaction.countDocuments({
        status: "Issued",
      });

    const returnedBooks =
      await Transaction.countDocuments({
        status: "Returned",
      });

    const activeMembers =
      await Member.countDocuments({
        status: "Active",
      });

    const pendingFines =
      await Transaction.aggregate([
        {
          $match: {
            finePaid: false,
            fine: {
              $gt: 0,
            },
          },
        },

        {
          $group: {
            _id: null,
            total: {
              $sum: "$fine",
            },
          },
        },
      ]);

    res.status(200).json({
      totalBooks,

      availableBooks:
        availableBooks[0]
          ?.total || 0,

      issuedBooks,

      returnedBooks,

      activeMembers,

      pendingFines:
        pendingFines[0]
          ?.total || 0,
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }
};

module.exports = {
  dashboardStats,
};