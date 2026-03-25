import express from "express";
import { cancelOrderController, checkoutOrderController, createRazorpayOrder, getAllOrdersController,  getSingleOrderController,  getUserOrdersController,  updateOrderStatusController, verifyPayment } from "../Controllers/orderController.js";
import { protect, restrictTo } from "../Middleware/authMiddleware.js";




const orderrouter = express.Router();


orderrouter.post("/checkout",protect,checkoutOrderController)
orderrouter.get("/my-orders",protect,getUserOrdersController)
orderrouter.get("/my-orders/:id",protect,getSingleOrderController)
orderrouter.patch("/cancel/:id",protect,cancelOrderController)



orderrouter.post("/razorpay-order",protect,createRazorpayOrder)
orderrouter.post("/verify-payment",protect,verifyPayment)



orderrouter.get("/admin",protect,restrictTo("admin"),getAllOrdersController)
orderrouter.patch("/admin/:id",protect,restrictTo("admin"),updateOrderStatusController)


export default orderrouter  