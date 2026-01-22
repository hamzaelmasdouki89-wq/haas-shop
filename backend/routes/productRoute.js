const express = require("express");
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
} = require("../controller/productController");
const { adminProtect, userProtect } = require("../middleware/protect");
const productRouter = express.Router();

productRouter.route("/").get(getProducts);
productRouter.route("/:id").get(getProduct);
productRouter.route("/create").post(userProtect, adminProtect, createProduct);
productRouter
  .route("/:id/update")
  .patch(userProtect, adminProtect, updateProduct);
productRouter
  .route("/:id/delete")
  .delete(userProtect, adminProtect, deleteProduct);
productRouter.route("/:id/reviews").post(userProtect, createProductReview);
module.exports = productRouter;
