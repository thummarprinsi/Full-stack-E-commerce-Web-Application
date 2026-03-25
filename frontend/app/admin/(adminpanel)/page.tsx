"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, CartesianGrid
} from "recharts";
import { 
  Users, Package, ShoppingBag, Clock, IndianRupee, 
  AlertTriangle, TrendingUp, Plus, ExternalLink, ArrowUpRight 
} from "lucide-react";
import api from "@/services/api";

type Stats = {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  totalRevenue: number;
};

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [salesChart, setSalesChart] = useState<any[]>([]);
  const [orderStatus, setOrderStatus] = useState<any[]>([]);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [lowStock, setLowStock] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, salesRes, statusRes, recentRes, lowStockRes] = await Promise.all([
        api.get("/admin/dashboard/stats"),
        api.get("/admin/dashboard/sales-chart"),
        api.get("/admin/dashboard/order-status-chart"),
        api.get("/admin/dashboard/recent-orders"),
        api.get("/admin/dashboard/low-stock")
      ]);

      setStats(statsRes.data.data);
      setSalesChart(salesRes.data.data);
      setOrderStatus(statusRes.data.data);
      setRecentOrders(recentRes.data.data);
      setLowStock(lowStockRes.data.data);
    } catch (error) {
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444"];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh]">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Syncing Analytics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10 animate-in fade-in duration-700">
      
      {/* 🔹 HEADER & QUICK ACTIONS */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter text-gray-900">
            Performance <span className="text-orange-600">Hub</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-1">Real-time store metrics</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.push('/admin/products/add')}
            className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition shadow-lg shadow-gray-200 active:scale-95"
          >
            <Plus size={16} /> New Product
          </button>
          <button 
            onClick={() => window.open('/', '_blank')}
            className="flex items-center gap-2 border border-gray-200 px-5 py-3 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition active:scale-95"
          >
            <ExternalLink size={16} /> View Store
          </button>
        </div>
      </div>

      {/* 🔹 STATS CARDS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard title="Total Revenue" value={`₹${stats?.totalRevenue?.toLocaleString()}`} icon={<IndianRupee size={20}/>} color="rose" />
        <StatCard title="Active Orders" value={stats?.totalOrders} icon={<ShoppingBag size={20}/>} color="emerald" />
        <StatCard title="Pending" value={stats?.pendingOrders} icon={<Clock size={20}/>} color="amber" />
        <StatCard title="Products" value={stats?.totalProducts} icon={<Package size={20}/>} color="blue" />
        <StatCard title="Customers" value={stats?.totalUsers} icon={<Users size={20}/>} color="indigo" />
      </div>

      {/* 🔹 CHARTS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sales Area Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
             <div>
                <h2 className="font-black uppercase italic text-gray-800 tracking-tight">Revenue Growth (7D)</h2>
                <span className="text-[10px] font-black text-green-500 flex items-center gap-1 mt-1">
                   <ArrowUpRight size={12} /> POSITIVE TREND DETECTED
                </span>
             </div>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={salesChart}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="_id" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
              <Tooltip contentStyle={{borderRadius: '15px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'}} />
              <Area type="monotone" dataKey="totalSales" stroke="#f97316" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Status Pie Chart */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
          <h2 className="font-black uppercase italic tracking-tight text-gray-800 self-start mb-10">Order Status</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={orderStatus} dataKey="count" nameKey="_id" innerRadius={60} outerRadius={85} paddingAngle={8}>
                {orderStatus.map((_, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} stroke="none" />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 mt-8 w-full">
            {orderStatus.map((status, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                <span className="text-[9px] font-black uppercase text-gray-500 tracking-wider">{status._id}: {status.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🔹 TABLES: RECENT ORDERS & LOW STOCK */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Recent Orders Table */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <h2 className="font-black uppercase italic tracking-tight text-gray-800 mb-8">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black uppercase text-gray-400 border-b border-gray-50">
                  <th className="pb-4">User</th>
                  <th className="pb-4">Amount</th>
                  <th className="pb-4">Status</th>
                  <th className="pb-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order) => (
                  <tr key={order._id} className="group hover:bg-gray-50 transition">
                    <td className="py-4 font-bold text-sm text-gray-700">{order.userInfo?.name || "Guest User"}</td>
                    <td className="py-4 font-black text-sm text-gray-900">₹{order.totalAmount}</td>
                    <td className="py-4">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter
                        ${order.status === 'pending' ? 'bg-amber-100 text-amber-600' : 
                          order.status === 'delivered' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 text-right text-[10px] font-bold text-gray-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-black uppercase italic tracking-tight text-red-600 flex items-center gap-2">
              <AlertTriangle size={18} /> Low Stock Alerts
            </h2>
          </div>
          <div className="space-y-4">
            {lowStock.length > 0 ? lowStock.map((p) => (
              <div key={p._id} className="flex items-center justify-between p-4 bg-red-50/30 rounded-2xl border border-red-100 hover:bg-red-50 transition">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center font-black text-red-600 shadow-sm border border-red-100">!</div>
                  <div>
                    <p className="text-sm font-black text-gray-800 uppercase tracking-tighter leading-none">{p.name}</p>
                    <p className="text-[10px] font-bold text-red-500 uppercase mt-1">Left in inventory: {p.stock}</p>
                  </div>
                </div>
                <span className="text-xs font-black text-gray-900 italic">₹{p.price}</span>
              </div>
            )) : (
              <div className="text-center py-10">
                <p className="text-[10px] font-black uppercase text-gray-300 tracking-[.2em]">All inventory is healthy</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

// 🔹 STAT CARD COMPONENT
function StatCard({ title, value, icon, color }: any) {
  const colors: any = {
    rose: "text-rose-600 bg-rose-50",
    emerald: "text-emerald-600 bg-emerald-50",
    amber: "text-amber-600 bg-amber-50",
    blue: "text-blue-600 bg-blue-50",
    indigo: "text-indigo-600 bg-indigo-50",
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{title}</p>
      <h3 className="text-2xl font-black mt-1 tracking-tight text-gray-900">
        {value || 0}
      </h3>
    </div>
  );
}