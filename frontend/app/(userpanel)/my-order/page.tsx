"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ShoppingBag, Package, ChevronRight, Calendar, Hash, IndianRupee, ArrowRight } from "lucide-react";
import api from "@/services/api";

type OrderItem = {
  product: string | { _id: string };
  name: string;
  image: string;
  price: number;
  quantity: number;
};

type Order = {
  _id: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders/my-orders");
      setOrders(res.data.data);
    } catch {
      router.push("/login");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "pending": return "bg-amber-50 text-amber-600 border-amber-100";
      case "confirmed": return "bg-blue-50 text-blue-600 border-blue-100";
      case "shipped": return "bg-indigo-50 text-indigo-600 border-indigo-100";
      case "delivered": return "bg-emerald-50 text-emerald-600 border-emerald-100";
      case "cancelled": return "bg-rose-50 text-rose-600 border-rose-100";
      default: return "bg-gray-50 text-gray-600 border-gray-100";
    }
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin mb-4"></div>
      <p className="text-gray-400 font-medium">Loading your purchase history...</p>
    </div>
  );

  if (orders.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center">
      <div className="bg-gray-50 p-8 rounded-full mb-6">
        <ShoppingBag size={60} className="text-gray-300" />
      </div>
      <h2 className="text-3xl font-bold text-gray-800">Your order list is empty</h2>
      <p className="text-gray-500 mt-3 text-lg">Time to fill it with some amazing products!</p>
      <button 
        onClick={() => router.push("/")}
        className="mt-10 bg-black text-white px-10 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-xl flex items-center gap-2"
      >
        Start Shopping <ArrowRight size={20} />
      </button>
    </div>
  );

  return (
    <div className="bg-[#f8f9fa] py-12 px-4 md:px-10 lg:px-16">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-5xl font-black text-gray-900 tracking-tight">Purchase History</h1>
            <p className="text-gray-500 mt-3 text-lg">Check the status of recent orders and manage returns.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
             <div className="text-right hidden sm:block">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Total Orders</p>
                <p className="text-xl font-black text-gray-900">{orders.length}</p>
             </div>
             <div className="h-10 w-[1px] bg-gray-100 hidden sm:block"></div>
             <Package size={32} className="text-black" />
          </div>
        </div>

        {/* Orders Grid/List */}
        <div className="grid grid-cols-1 gap-8">
          {orders.map((order) => (
            <div 
              key={order._id} 
              className="bg-white rounded-[32px] border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 overflow-hidden"
            >
              
              <div className="p-8 border-b border-gray-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                  <div>
                    <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.1em] mb-1">Order Placed</p>
                    <p className="text-sm font-bold text-gray-800">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.1em] mb-1">Order ID</p>
                    <p className="text-sm font-bold text-gray-800">#{order._id.slice(-8).toUpperCase()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.1em] mb-1">Order Status</p>
                    <span className={`inline-block px-3 py-1 rounded-lg text-[10px] font-black border uppercase tracking-wider ${getStatusStyles(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black text-gray-400 tracking-[0.1em] mb-1">Payment</p>
                    <span className={`text-sm font-bold ${order.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      ● {order.paymentStatus.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => router.push(`/my-order/${order._id}`)}
                  className="group flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-2xl font-bold hover:bg-black transition-all shadow-lg active:scale-95"
                >
                  View Details
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Wide Items List */}
              <div className="p-8 bg-white">
                <div className="space-y-8">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex flex-col md:flex-row md:items-center gap-8 group/item">
                      <div className="relative shrink-0">
                        <img
                          src={
    Array.isArray(item.image) 
      ? item.image[0] 
      : (item.image || '/placeholder.png')
  }
                          alt={item.name}
                          className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-[24px] border border-gray-50 shadow-sm group-hover/item:scale-105 transition-transform duration-500"
                        />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-extrabold text-gray-900 mb-2">{item.name}</h3>
                            <p className="text-gray-400 text-sm font-medium">Quantity: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-gray-400 font-bold mb-1 uppercase tracking-tighter">Subtotal</p>
                            <p className="text-xl font-black text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Total Bar */}
              <div className="bg-gray-50/80 px-8 py-6 flex justify-end border-t border-gray-50">
                 <div className="flex items-center gap-6">
                    <span className="text-gray-500 font-bold uppercase text-xs tracking-widest">Total Paid</span>
                    <span className="text-3xl font-black text-gray-900 flex items-center">
                      <IndianRupee size={24} strokeWidth={3} />
                      {order.totalAmount.toLocaleString()}
                    </span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}