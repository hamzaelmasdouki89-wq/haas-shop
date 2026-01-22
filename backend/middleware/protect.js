const jwt = require("jsonwebtoken");
const User = require("../model/userModel");

// USER MUST BE AUTHORIZED
const userProtect = async (req, res, next) => {
  try {
    let token = null;

    // 1) Try cookie
    if (req.cookies && req.cookies.jwt) {
      token = req.cookies.jwt;
    }

    // 2) Try Authorization header: Bearer <token>
    if (!token && req.headers && req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.userId).select("-password");
      return next();
    } catch (err) {
      console.log(err);
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  } catch (err) {
    console.log(err);
    return res.status(401).json({ message: "Not authorized" });
  }
};

// ADMIN MUST BE AUTHORIZED
const adminProtect = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    return next();
  } else {
    return res.status(403).json({ message: "Not authorized as admin" });
  }
};

module.exports = { userProtect, adminProtect };
