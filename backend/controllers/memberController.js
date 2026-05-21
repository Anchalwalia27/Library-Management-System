const Member = require("../models/Member");

// ADD MEMBER
const addMember =
  async (req, res) => {

    try {

      const {
        name,
        email,
        phone,
        membershipType,
      } = req.body;

      // Membership Number
      const membershipNumber =
        "MEM" +
        Date.now();

      // EXPIRY DATE
      const expiryDate =
        new Date();

      if (
        membershipType ===
        "6 Months"
      ) {

        expiryDate.setMonth(
          expiryDate.getMonth() + 6
        );

      }

      if (
        membershipType ===
        "1 Year"
      ) {

        expiryDate.setFullYear(
          expiryDate.getFullYear() +
            1
        );

      }

      if (
        membershipType ===
        "2 Years"
      ) {

        expiryDate.setFullYear(
          expiryDate.getFullYear() +
            2
        );

      }

      const member =
        await Member.create({
          membershipNumber,
          name,
          email,
          phone,
          membershipType,
          expiryDate,
        });

      res.status(201).json(
        member
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }
  };

// GET MEMBERS
const getMembers =
  async (req, res) => {

    try {

      const members =
        await Member.find();

      res.status(200).json(
        members
      );

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }
  };

// EXTEND MEMBERSHIP
const extendMembership =
  async (req, res) => {

    try {

      const member =
        await Member.findById(
          req.params.id
        );

      if (!member) {

        return res.status(404).json({
          message:
            "Member not found",
        });

      }

      member.expiryDate
        .setMonth(
          member.expiryDate.getMonth() +
            6
        );

      await member.save();

      res.status(200).json({
        message:
          "Membership extended",
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }
  };

// CANCEL MEMBERSHIP
const cancelMembership =
  async (req, res) => {

    try {

      const member =
        await Member.findById(
          req.params.id
        );

      member.status =
        "Cancelled";

      await member.save();

      res.status(200).json({
        message:
          "Membership cancelled",
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }
  };

module.exports = {
  addMember,
  getMembers,
  extendMembership,
  cancelMembership,
};