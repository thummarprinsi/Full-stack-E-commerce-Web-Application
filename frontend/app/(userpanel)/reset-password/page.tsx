"use client";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/services/api";
import { toast } from "react-hot-toast";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  
  const [formData, setFormData] = useState({ otp: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword !== formData.confirmPassword) return toast.error("Passwords don't match!");

    setLoading(true);
    try {
      const res = await api.post("/auth/reset-password", {
        email: email.trim(),
        otp: formData.otp.trim(),
        newPassword: formData.newPassword,
      });
      if (res.data.success) {
        toast.success("Password reset successfully!");
        router.push("/login");
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Invalid Request");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] p-6">
      <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-xl shadow-black/5 border border-gray-100">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black italic uppercase tracking-tighter text-black">Reset Password</h2>
          <p className="text-gray-400 text-xs mt-2 uppercase tracking-widest font-bold">Secure update for: <span className="text-black italic">{email}</span></p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black text-gray-400 ml-2 tracking-widest">Verification OTP</label>
            <input
              type="text"
              placeholder="000 000"
              maxLength={6}
              className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-black focus:bg-white outline-none transition-all font-mono text-center text-xl tracking-[0.5em] font-bold"
              onChange={(e) => setFormData({ ...formData, otp: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black text-gray-400 ml-2 tracking-widest">New Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-black focus:bg-white outline-none transition-all"
              onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-black text-gray-400 ml-2 tracking-widest">Confirm Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-6 py-4 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-black focus:bg-white outline-none transition-all"
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />
          </div>

          <button disabled={loading} className="w-full bg-black text-white py-5 rounded-2xl font-black tracking-widest hover:bg-zinc-800 transition-all active:scale-[0.98] shadow-lg mt-4 uppercase italic">
            {loading ? "Updating..." : "Confirm Reset"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-black italic">LOADING...</div>}><ResetPasswordContent /></Suspense>;
}