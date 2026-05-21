const jwt = require("jsonwebtoken");

const protect = async (
  req,
  res,
  next
) => {

  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {

    try {

      token =
        req.headers.authorization.split(
          " "
        )[1];

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      );

      req.user = decoded;

      next();

    } catch (error) {

      return res.status(401).json({
        message: "Not authorized",
      });

    }

  }

  if (!token) {

    return res.status(401).json({
      message: "No token",
    });

  }
};

// ADMIN ACCESS
const adminOnly = (
  req,
  res,
  next
) => {

  if (req.user.role !== "admin") {

    return res.status(403).json({
      message:
        "Admin access only",
    });

  }

  next();
};

module.exports = {
  protect,
  adminOnly,
};