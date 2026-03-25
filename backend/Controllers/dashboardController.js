import { getDashboardStatsService, getLowStockProductsService, getOrderStatusChartService, getRecentOrdersService, getSalesChartService } from "../services/dashboardService.js";

;

export const getDashboardStats = async (req, res) => {
  try {
    const data = await getDashboardStatsService();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getSalesChart = async (req, res) => {
  try {
    const data = await getSalesChartService();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getOrderStatusChart = async (req, res) => {
  try {
    const data = await getOrderStatusChartService();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getRecentOrders = async (req, res) => {
  try {
    const data = await getRecentOrdersService();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getLowStockProducts = async (req, res) => {
  try {
    const data = await getLowStockProductsService();
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};