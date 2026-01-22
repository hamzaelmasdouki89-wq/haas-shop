const User = require("../model/userModel");
const generateToken = require("../utils/generateToken");

// PUBLIC USER && ADMIN FUNCTIONALITY
// POST REQUEST
const authUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      const token = generateToken(res, user._id);
      res.status(200).json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        isAdmin: user.isAdmin,
        token,
      });
    } else {
      res.status(404).json("Invalid Email Or Password");
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUBLIC USER && ADMIN FUNCTIONALITY
// POST REQUEST
const logOut = async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: "Logged out successfully" });
};

// PUBLIC USER && ADMIN FUNCTIONALITY
// POST REQUEST
const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;
    const userExist = await User.findOne({ email });
    if (userExist) {
      res.status(400).json({
        message: "User already exist",
      });
    }
    const user = await User.create({
      firstName,
      lastName,
      email,
      password,
    });
    if (user) {
      const token = generateToken(res, user._id);
      res.status(200).json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        isAdmin: user.isAdmin,
        token,
      });
    } else {
      res.status(400).json({
        message: "Invalid user data",
      });
    }
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// PRIVATE USER && ADMIN FUNCTIONALITY
// GET REQUEST
const userProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      res.status(200).json({
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        isAdmin: user.isAdmin,
      });
    } else {
      res.status(404).json("User Not Found!");
    }
  } catch (err) {
    res.status(500).json("Something Wrong!");
  }
};

// PRIVATE USER && ADMIN FUNCTIONALITY
// GET REQUEST
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user) {
      user.firstName = req.body.firstName || user.firstName;
      user.lastName = req.body.lastName || user.lastName;
      user.email = req.body.email || user.email;

      if (req.body.password) {
        user.password = req.body.password;
      }

      const userUpdate = await user.save();

      res.status(201).json({
        _id: userUpdate._id,
        firstName: userUpdate.firstName,
        lastName: userUpdate.lastName,
        email: userUpdate.email,
        isAdmin: userUpdate.isAdmin,
      });
    } else {
      res.status(404).json("User Not Found!");
    }
  } catch (err) {
    console.log(err);
    res.status(500).json("Something Wrong!");
  }
};

const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(404).json("Invalid Data!");
  }
};

// PRIVATE ADMIN FUNCTIONALITY
// GET REQUEST
const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json("Something Wrong!");
  }
};

// PRIVATE ADMIN FUNCTIONALITY
// GET REQUEST
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status("User ID Not Match!");
  }
};

// PRIVATE ADMIN FUNCTIONALITY
// DELETE REQUEST
const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json("User Delete Successfully!");
  } catch (err) {
    console.log(err);
    res.status(404).json("Invalid User ID!");
  }
};

module.exports = {
  authUser,
  logOut,
  registerUser,
  userProfile,
  updateProfile,
  getUsers,
  getUser,
  deleteUser,
  updateUser,
};
