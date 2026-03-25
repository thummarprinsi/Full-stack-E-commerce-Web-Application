"use client";
import { useState } from "react";
import api from "@/services/api";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/auth/forget-password", { email });
      if (res.data.success) {
        toast.success("Reset OTP sent to your email!");
        router.push(`/reset-password?email=${encodeURIComponent(email)}`);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "User not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] p-6">
      <div className="max-w-md w-full bg-white p-10 rounded-[2.5rem] shadow-xl shadow-black/5 border border-gray-100 text-center">
        <div className="mb-8">
          <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3 shadow-lg shadow-black/20">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z" />
            </svg>
          </div>
          <h2 className="text-3xl font-black italic uppercase tracking-tighter text-black">Forgot Password?</h2>
          <p className="text-gray-400 mt-2 text-sm font-medium">No worries! Enter your email to receive a secure 6-digit code.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-6 py-5 bg-gray-50 border-2 border-transparent rounded-2xl focus:border-black focus:bg-white outline-none transition-all duration-300 font-medium"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button 
            disabled={loading} 
            className="w-full bg-black text-white py-5 rounded-2xl font-black tracking-widest hover:bg-zinc-800 transition-all active:scale-[0.98] disabled:opacity-50 shadow-xl shadow-black/10 uppercase italic"
          >
            {loading ? "Sending Code..." : "Send Reset OTP"}
          </button>
        </form>
        
        <button onClick={() => router.back()} className="mt-8 text-sm font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-widest italic">
          ← Back to Login
        </button>
      </div>
    </div>
  );
}