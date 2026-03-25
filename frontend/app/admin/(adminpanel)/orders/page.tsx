"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { ShoppingBag, User, CreditCard, Calendar, Box, CheckCircle, Clock } from "lucide-react";
import api from "@/services/api";

type OrderItem = { name: string; quantity: number; price: number;image: string[]; };
type Order = {
  _id: string;
  userInfo: { name: string; email: string; };
  items: OrderItem[];
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/admin");
      setOrders(res.data.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId: string, status: string) => {
    try {
      await api.patch(`/orders/admin/${orderId}`, { status });
      setOrders(prev => prev.map(order => order._id === orderId ? { ...order, status } : order));
      toast.success("Order status synchronized");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update order status");
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
      <div className="w-12 h-12 border-4 border-black border-t-emerald-500 rounded-full animate-spin"></div>
      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Fetching Logistics...</p>
    </div>
  );

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gray-800 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-black uppercase italic tracking-tighter leading-none">Order <span className="text-emerald-500">Pipeline</span></h1>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em] mt-3">Live transaction monitoring</p>
        </div>
        <div className="relative z-10 bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 rounded-2xl flex items-center gap-4">
          <ShoppingBag className="text-emerald-500" />
          <span className="text-2xl font-black italic">{orders.length} <span className="text-[10px] not-italic text-gray-400 uppercase tracking-widest ml-2">Total Orders</span></span>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-emerald-600/20 blur-[80px] rounded-full"></div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 text-[10px] font-black uppercase text-gray-400 tracking-widest border-b border-gray-100">
              <th className="p-8">Reference</th>
              <th className="p-8">Customer</th>
              <th className="p-8">Manifest</th>
              <th className="p-8 text-center">Revenue</th>
              <th className="p-8 text-center">Fulfillment</th>
              <th className="p-8 text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {orders.map(order => (
              <tr key={order._id} className="group hover:bg-gray-50/50 transition-all duration-300">
                <td className="p-8 font-black text-gray-400 group-hover:text-black transition-colors">#{order._id.slice(-6).toUpperCase()}</td>
                <td className="p-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-black group-hover:text-white transition-all"><User size={18}/></div>
                    <div>
                      <p className="font-black text-gray-900 uppercase tracking-tighter leading-none mb-1">{order.userInfo.name}</p>
                      <p className="text-[10px] font-bold text-gray-400">{order.userInfo.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-8">
                  <div className="space-y-1">
                    {order.items.map((item, i) => (
                      <p key={i} className="text-[11px] font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-lg inline-block mr-2">
                        {item.name} <span className="text-black ml-1">x{item.quantity}</span>
                      </p>
                    ))}
                  </div>
                </td>
                <td className="p-8 text-center">
                  <div className="inline-flex items-center gap-1 font-black text-lg">
                    <span className="text-xs">₹</span>{order.totalAmount.toLocaleString()}
                  </div>
                  <div className={`text-[9px] font-black uppercase tracking-tighter ${order.paymentStatus === 'paid' ? 'text-emerald-500' : 'text-orange-500'}`}>
                    {order.paymentStatus}
                  </div>
                </td>
                <td className="p-8 text-center">
                  <select
                    value={order.status}
                    onChange={e => updateStatus(order._id, e.target.value)}
                    className={`text-[10px] font-black uppercase tracking-widest border-2 rounded-xl px-4 py-2 outline-none transition-all cursor-pointer
                      ${order.status === 'delivered' ? 'border-emerald-100 text-emerald-600' : 'border-gray-100 text-gray-600 focus:border-black'}`}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="p-8 text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase">{new Date(order.createdAt).toLocaleDateString()}</p>
                  <p className="text-[9px] font-bold text-gray-300 uppercase">{new Date(order.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}