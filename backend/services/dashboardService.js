import { Signin } from "../Models/signin.js";
import { Product } from "../Models/product.js";
import { Order } from "../Models/order.js";

// 1️⃣ Summary Cards
export const getDashboardStatsService = async () => {
  const totalUsers = await Signin.countDocuments();
  const totalProducts = await Product.countDocuments();
  const totalOrders = await Order.countDocuments();

  const pendingOrders = await Order.countDocuments({ status: "pending" });

  const revenue = await Order.aggregate([
    { $match: { paymentStatus: "paid" } },
    { $group: { _id: null, total: { $sum: "$totalAmount" } } }
  ]);

  return {
    totalUsers,
    totalProducts,
    totalOrders,
    pendingOrders,
    totalRevenue: revenue[0]?.total || 0
  };
};


// 2️⃣ Sales Chart (last 7 days)
export const getSalesChartService = async () => {
  const data = await Order.aggregate([
    {
      $group: {
        _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
        totalSales: { $sum: "$totalAmount" },
        totalOrders: { $sum: 1 }
      }
    },
    { $sort: { _id: -1 } },
    { $limit: 7 }
  ]);

  return data.reverse();
};


// 3️⃣ Order Status Chart
export const getOrderStatusChartService = async () => {
  const data = await Order.aggregate([
    {
      $group: {
        _id: "$status",
        count: { $sum: 1 }
      }
    }
  ]);

  return data;
};


// 4️⃣ Recent Orders
export const getRecentOrdersService = async () => {
  const orders = await Order.find()
    .sort({ createdAt: -1 })
    .limit(5)
    .populate("userInfo", "name email");

  return orders;
};


// 5️⃣ Low Stock Products
export const getLowStockProductsService = async () => {
  const products = await Product.find({ stock: { $lte: 5 } })
    .select("name stock price")
    .limit(5);

  return products;
};