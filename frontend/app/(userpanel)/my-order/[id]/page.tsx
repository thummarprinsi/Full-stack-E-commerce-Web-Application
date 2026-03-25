"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import api from "@/services/api";

type Review = { _id: string; rating: number; comment: string; };
type OrderItem = { product: any; name: string; image: string; price: number; quantity: number; };
type Order = {
  _id: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
  contact: { phone: string; address: string; };
  paymentDetails: { method: string; razorpayPaymentId?: string; };
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState<{ [key: string]: Review | null }>({});
  const [ratings, setRatings] = useState<{ [key: string]: number }>({});
  const [comments, setComments] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const fetchOrder = async () => {
    try {
      const res = await api.get(`/orders/my-orders/${id}`);
      setOrder(res.data.data);
    } catch {
      toast.error("Failed to load order");
      router.push("/my-order");
    } finally { setLoading(false); }
  };

  const fetchUserReview = async (productId: string) => {
    try {
      const res = await api.get(`/reviews/my/${productId}`);
      if (res.data) {
        setReviews(prev => ({ ...prev, [productId]: res.data }));
        setRatings(prev => ({ ...prev, [productId]: res.data.rating }));
        setComments(prev => ({ ...prev, [productId]: res.data.comment }));
      }
    } catch {}
  };

  const handleCancelOrder = async (orderId: string) => {
  if (!confirm("Are you sure you want to cancel this order?")) return;

  try {
    setLoading(true); 
    const res = await api.patch(`/orders/cancel/${orderId}`); 

    if (res.data.success) {
      toast.success("Order cancelled successfully and stock restored! 📦");
      
      fetchOrder();
    }
  } catch (err: any) {
    toast.error(err.response?.data?.message || "Failed to cancel order");
  } finally {
    setLoading(false);
  }
};

  useEffect(() => { fetchOrder(); }, []);

  useEffect(() => {
    if (order?.items) {
      order.items.forEach(item => {
        const pId = typeof item.product === 'object' ? item.product._id : item.product;
        fetchUserReview(pId);
      });
    }
  }, [order]);

  const handleSubmitReview = async (productId: string) => {
    try {
      setSubmitting(true);
      const payload = { rating: ratings[productId] || 5, comment: comments[productId] };
      if (!payload.comment) return toast.error("Write a comment");
      if (reviews[productId]) {
        await api.put(`/reviews/${productId}`, payload);
      } else {
        await api.post(`/reviews/${productId}`, payload);
      }
      toast.success("Review updated");
      fetchUserReview(productId);
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Error");
    } finally { setSubmitting(false); }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-amber-50 text-amber-700 border-amber-100";
      case "delivered": return "bg-emerald-50 text-emerald-700 border-emerald-100";
      default: return "bg-blue-50 text-blue-700 border-blue-100";
    }
  };

  if (loading) return <div className="p-20 text-center font-black animate-pulse text-xs">LOADING ORDER...</div>;
  if (!order) return null;

  return (
    <div className="min-h-screen bg-white py-8 md:py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto space-y-8 md:space-y-10">
        
        <div className="flex flex-col md:flex-row md:justify-between md:items-end border-b-2 border-black pb-6 gap-4">
          <div>
            <button onClick={() => router.back()} className="text-[9px] font-black uppercase tracking-widest mb-4 flex items-center gap-2 text-gray-400">← Back</button>
            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">Order Info</h1>
          </div>
          <div className="md:text-right">
            <p className="text-[9px] font-black uppercase text-gray-400">Ordered On</p>
            <p className="font-bold text-sm md:text-lg">{new Date(order.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="p-6 md:p-8 border-2 border-gray-100 rounded-2xl md:rounded-3xl">
            <p className="text-[9px] font-black uppercase text-gray-400 mb-4">Status</p>
            <span className={`px-4 py-1.5 rounded-full font-black text-[9px] uppercase border ${getStatusColor(order.status)}`}>{order.status}</span>
          </div>
          <div className="p-6 md:p-8 border-2 border-gray-100 rounded-2xl md:rounded-3xl">
            <p className="text-[9px] font-black uppercase text-gray-400 mb-4">Shipping To</p>
            <p className="font-bold text-[11px] md:text-sm uppercase leading-relaxed">{order.contact.address}</p>
          </div>
          <div className="p-6 md:p-8 border-2 border-gray-100 rounded-2xl md:rounded-3xl">
            <p className="text-[9px] font-black uppercase text-gray-400 mb-4">Method</p>
            <p className="font-black text-lg md:text-xl italic uppercase">{order.paymentDetails.method}</p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Items in Package</h2>
          {order.items.map((item, idx) => {
            const pId = typeof item.product === 'object' ? item.product._id : item.product;
            return (
              <div key={idx} className="group border-b border-gray-100 pb-10">
                <div className="flex flex-col sm:flex-row gap-6 md:gap-10">
                  <div className="w-32 h-44 md:w-40 md:h-52 bg-gray-50 rounded-2xl overflow-hidden shrink-0 mx-auto sm:mx-0">
                    <img src={
    Array.isArray(item.image) 
      ? item.image[0] 
      : (item.image || '/placeholder.png')
  } className="w-full h-full object-cover" alt={item.name}/>
                  </div>
                  <div className="flex-1 space-y-4 text-center sm:text-left">
                    <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-2">
                      <div>
                        <h3 className="text-2xl md:text-3xl font-black uppercase italic">{item.name}</h3>
                        <p className="text-gray-400 font-bold text-xs uppercase">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-2xl md:text-3xl font-black italic whitespace-nowrap">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>

                    {order.status === "delivered" && (
                      <div className="bg-gray-50 p-4 md:p-6 rounded-2xl mt-4 max-w-xl mx-auto sm:mx-0">
                        <div className="flex justify-center sm:justify-start gap-1 mb-3">
                          {[1,2,3,4,5].map(n => (
                            <button key={n} onClick={() => setRatings(prev => ({ ...prev, [pId]: n }))} className={`text-lg ${ (ratings[pId] || 5) >= n ? "text-black" : "text-gray-200" }`}>★</button>
                          ))}
                        </div>
                        <textarea className="w-full p-3 rounded-xl border-none outline-none text-xs mb-3 bg-white" placeholder="Comment..." value={comments[pId] || ""} onChange={(e) => setComments(prev => ({ ...prev, [pId]: e.target.value }))} rows={2}/>
                        <button disabled={submitting} onClick={() => handleSubmitReview(pId)} className="w-full sm:w-auto bg-black text-white px-6 py-2.5 rounded-full font-black uppercase text-[9px] tracking-widest">{reviews[pId] ? "Update" : "Submit"}</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-black text-white p-8 md:p-12 rounded-[2rem] md:rounded-[40px] flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <p className="text-[9px] font-black uppercase tracking-[0.4em] text-gray-500 mb-2">Grand Total</p>
            <p className="text-5xl md:text-7xl font-black italic tracking-tighter">₹{order.totalAmount.toLocaleString()}</p>
          </div>
          {order.status === "pending" && (
            <button
            onClick={() => handleCancelOrder(order._id)}
            className="w-full md:w-auto px-10 py-4 bg-white text-black rounded-full font-black uppercase text-[10px] tracking-widest">Cancel Order</button>
          )}
        </div>
      </div>
    </div>
  );
}