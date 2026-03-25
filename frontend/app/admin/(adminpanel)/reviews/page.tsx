"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Star, Trash2, MessageSquare, Package, Mail } from "lucide-react";
import api from "@/services/api";

type Review = {
  _id: string;
  rating: number;
  comment: string;
  userId?: { email?: string; };
  productId?: { name?: string; image?: string; price?: number; };
};

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    try {
      const res = await api.get("/reviews/product");
      setReviews(res.data);
    } catch (error) {
      toast.error("Failed to load feedback");
    } finally {
      setLoading(false);
    }
  };

  const deleteReview = async (id: string) => {
    if (!confirm("Remove this feedback permanently?")) return;
    try {
      await api.delete(`/reviews/${id}`);
      toast.success("Review purged");
      fetchReviews();
    } catch { toast.error("Action failed"); }
  };

  useEffect(() => { fetchReviews(); }, []);

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center gap-6">
        <div className="w-16 h-16 bg-yellow-400 rounded-3xl flex items-center justify-center shadow-lg shadow-yellow-100 text-black rotate-3">
          <Star fill="currentColor" size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black uppercase italic tracking-tighter">Public <span className="text-yellow-500">Sentiment</span></h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.4em]">Review & Rating Management</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((r) => (
          <div key={r._id} className="group bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl shadow-gray-100/50 hover:border-yellow-400 transition-all duration-500 relative">
            <div className="flex items-start justify-between mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < r.rating ? "#EAB308" : "none"} className={i < r.rating ? "text-yellow-500" : "text-gray-200"} />
                ))}
              </div>
              <button onClick={() => deleteReview(r._id)} className="opacity-0 group-hover:opacity-100 p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all">
                <Trash2 size={16} />
              </button>
            </div>

            <div className="flex items-center gap-4 mb-6 bg-gray-50 p-4 rounded-[1.5rem]">
              <img 
                src={
    Array.isArray(r.productId?.image) 
      ? r.productId?.image[0] 
      : (r.productId?.image || '/placeholder.png')
  } 
                className="w-14 h-14 object-cover rounded-xl border border-white shadow-sm" alt="" 
              />
              <div className="overflow-hidden">
                <p className="font-black text-[11px] uppercase truncate tracking-tighter">{r.productId?.name || "Deleted Product"}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">₹{r.productId?.price}</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-gray-600 font-medium text-sm leading-relaxed italic">"{r.comment}"</p>
              <div className="flex items-center gap-2 pt-4 border-t border-gray-50 text-[10px] font-black uppercase text-gray-400 tracking-widest">
                <Mail size={12} className="text-yellow-500"/> {r.userId?.email || "Anonymous User"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 