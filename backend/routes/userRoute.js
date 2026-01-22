const express = require("express");
const {
  authUser,
  logOut,
  registerUser,
  getUsers,
  getUser,
  deleteUser,
  userProfile,
  updateProfile,
  updateUser,
} = require("../controller/userController");
const { userProtect, adminProtect } = require("../middleware/protect");

const userRouter = express.Router();

userRouter.route("/login").post(authUser);
userRouter.route("/logout").post(logOut);
userRouter.route("/register").post(registerUser);
userRouter.route("/profile").get(userProtect, userProfile);
userRouter.route("/profile/update").patch(userProtect, updateProfile);
userRouter.route("/:id").patch(userProtect, adminProtect, updateUser);

userRouter.route("/").get(userProtect, adminProtect, getUsers);
userRouter.route("/:id").get(userProtect, adminProtect, getUser);
userRouter.route("/:id/delete").delete(userProtect, adminProtect, deleteUser);

module.exports = userRouter;
