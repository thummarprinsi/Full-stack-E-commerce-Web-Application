"use client";
import { useState } from "react";
import api from "@/services/api";
import { toast } from "react-hot-toast";

export default function ChangePassword() {
  const [data, setData] = useState({oldPassword: "", newPassword: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/change-password", data);
      if (res.data.success) {
        toast.success("Password updated successfully!");
        setData({oldPassword: "", newPassword: "" });
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-1 w-12 bg-black rounded-full"></div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter">Account Security</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-black/5 space-y-5">
          <div className="space-y-2">
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest ml-1">Current Password</p>
            <input
              type="password"
              placeholder="Enter current password"
              className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-black focus:bg-white outline-none transition-all font-medium"
              value={data.oldPassword}
              onChange={(e) => setData({ ...data, oldPassword: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <p className="text-[10px] uppercase font-bold text-gray-400 tracking-widest ml-1">New Password</p>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-black focus:bg-white outline-none transition-all font-medium"
              value={data.newPassword}
              onChange={(e) => setData({ ...data, newPassword: e.target.value })}
              required
            />
          </div>

          <button 
            disabled={loading} 
            className="w-full bg-black text-white py-5 rounded-2xl font-black tracking-widest hover:bg-zinc-800 transition-all active:scale-[0.98] mt-4 uppercase italic shadow-xl shadow-black/10"
          >
            {loading ? "Processing..." : "Save Changes"}
          </button>
        </form>
        <p className="text-center text-xs text-gray-400 mt-8 font-medium">Use at least 8 characters with letters and numbers.</p>
      </div>
    </div>
  );
}