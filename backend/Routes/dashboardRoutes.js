import express from "express";

import { getDashboardStats, getLowStockProducts, getOrderStatusChart, getRecentOrders, getSalesChart } from "../Controllers/dashboardController.js";
import { protect, restrictTo } from "../Middleware/authMiddleware.js";



const dashboardRouter = express.Router();

dashboardRouter.get("/stats",protect,restrictTo("admin"), getDashboardStats);
dashboardRouter.get("/sales-chart",protect,restrictTo("admin"), getSalesChart);
dashboardRouter.get("/order-status-chart",protect,restrictTo("admin"), getOrderStatusChart);
dashboardRouter.get("/recent-orders",protect,restrictTo("admin"), getRecentOrders);
dashboardRouter.get("/low-stock",protect,restrictTo("admin"), getLowStockProducts);

export default dashboardRouter;