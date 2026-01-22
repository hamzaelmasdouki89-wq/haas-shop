const express = require("express");
const {
  addOrderItems,
  getMyOrders,
  getOrderById,
  updateOrderToPaid,
  getAllOrders,
  updateOrderToDelivred,
} = require("../controller/orderController");
const { userProtect, adminProtect } = require("../middleware/protect");

const orderRouter = express.Router();

// User routes
orderRouter
  .route("/")
  .post(userProtect, addOrderItems)
  .get(userProtect, getMyOrders);

orderRouter.route("/:id").get(userProtect, getOrderById);
orderRouter.route("/:id/pay").patch(userProtect, updateOrderToPaid);

// Admin routes
orderRouter
  .route("/admin/orders")
  .get(userProtect, adminProtect, getAllOrders);

orderRouter
  .route("/admin/orders/:id/deliver")
  .patch(userProtect, adminProtect, updateOrderToDelivred);

module.exports = orderRouter;
