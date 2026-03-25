"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AxiosError } from "axios";
import { toast } from "react-hot-toast";
import Link from "next/link";
import api from "@/services/api";

type Data = {
  email: string;
  password: string;
};

type LoginResponse = {
  message: string;
  success: boolean;
  role: string;
};

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState<Data>({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      toast.error("All fields are required");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post<LoginResponse>(
        "/auth/login",
        { email, password }
      );
      if (res.data.success) {
        
        toast.success(res.data.message);
      if(res.data.role === "admin"){
        router.push("/admin");
      }else{
        router.push("/");
      }
    }
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err.response?.data.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white flex items-center justify-center z-[999]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-gray-100 border-t-black rounded-full animate-spin"></div>
          <span className="text-[10px] font-black tracking-[0.3em] uppercase">Loading Experience........</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-white font-sans">
      <div className="hidden lg:flex lg:w-1/2 bg-black items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gray-800/20 rounded-full blur-[120px]"></div>
        
        <div className="z-10 text-white max-w-md">
          <div className="w-16 h-1 w-12 bg-white mb-8"></div> 
          <h1 className="text-6xl font-extrabold tracking-tighter leading-tight">
            Elevate <br /> Your Style.
          </h1>
          <p className="mt-6 text-xl font-light leading-relaxed opacity-70">
            Login to access your personalized dashboard, exclusive collections, and world-class support.
          </p>
          <div className="mt-12 flex gap-2">
             <div className="w-8 h-1 bg-white"></div>
             <div className="w-4 h-1 bg-white/20"></div>
             <div className="w-4 h-1 bg-white/20"></div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-white">
        <div className="w-full max-w-md">
          {/* Brand Logo for Mobile */}
          <div className="lg:hidden mb-12">
             <h2 className="text-2xl font-black tracking-tighter uppercase italic">EcommHub</h2>
          </div>

          <div className="mb-10">
            <h2 className="text-4xl font-bold text-black tracking-tight">Welcome Back</h2>
            <p className="text-gray-400 mt-2 font-medium">Please enter your credentials.</p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div>
              <label className="block text-[12px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="email@example.com"
                className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-xl focus:outline-none focus:bg-white focus:border-black transition-all duration-300 text-gray-900 shadow-sm font-medium"
              />
            </div>

            {/* Password Field */}
            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="block text-[12px] uppercase tracking-widest font-bold text-gray-500">Password</label>
             
              </div>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-xl focus:outline-none focus:bg-white focus:border-black transition-all duration-300 text-gray-900 shadow-sm font-medium"
              />
              <Link href="/forgot-password" className="text-sm font-bold text-gray-700 mt-3 block text-right hover:text-black">
                Forgot ?
              </Link>
            </div>
            

            {/* Submit Button (Black Minimalist) */}
          
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-black/10"
            >
              
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                "LOG IN"
              )}
            </button>
          </form>

          {/* Bottom Link */}
          <div className="mt-12 pt-8 border-t border-gray-100 text-center">
            <p className="text-gray-500 font-medium">
              Don't have an account?{" "}
              <Link href="/signup" className="text-black font-black underline underline-offset-4 hover:opacity-60 transition">
                JOIN US
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}