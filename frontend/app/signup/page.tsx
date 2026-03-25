"use client";

import { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-hot-toast";
import Link from "next/link";
import api from "@/services/api";

type Data = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

type SigninResponse = {
  message: string;
  success: boolean;
};

export default function Signin() {
  const router = useRouter();
  const [formData, setFormData] = useState<Data>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    if (!name || !email || !password || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post<SigninResponse>("/auth/signin", {
        name,
        email,
        password,
        
      });
      if(res.data.success){
        toast.success("OTP sent to your email!");
      router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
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
          <span className="text-[10px] font-black tracking-[0.3em] uppercase">Loading .........</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-white font-sans">
      
      {/*  LEFT SIDE: Signin Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-gray-50/50">
        <div className="w-full max-w-lg">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-10">
             <h2 className="text-3xl font-bold text-gray-900">EcommHub</h2>
          </div>

          <div className="mb-10">
            <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
              Create Account
            </h2>
            <p className="text-gray-500 mt-3 font-medium text-lg">
              Start your journey with us. Fill in your details.
            </p>
          </div>

          <form className="grid grid-cols-1 gap-6" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-gray-800 shadow-sm"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-gray-800 shadow-sm"
              />
            </div>

            {/* Password Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-gray-800 shadow-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5 ml-1">Confirm</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full px-5 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-gray-800 shadow-sm"
                />
              </div>
            </div>

            {/* Submit Button (Black Theme) */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-900 shadow-xl shadow-gray-100 active:scale-[0.98] transition-all flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                "Get Started"
              )}
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-10 text-center text-gray-500 font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-gray-900 hover:text-black font-bold underline underline-offset-4 decoration-gray-300 hover:decoration-gray-500 transition">
              Sign in here
            </Link>
          </p>
        </div>
      </div>

      {/*  RIGHT SIDE: Image/Gradient (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-950 items-center justify-center p-12 relative overflow-hidden">
         {/* A simple decorative graphic (can be replaced with an actual <img />) */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-gray-700 via-gray-900 to-black rounded-full blur-[100px] opacity-70"></div>
         
         <div className="z-10 text-white max-w-lg text-center">
             <div className="w-24 h-24 bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20 flex items-center justify-center mx-auto mb-10">
                <span className="text-5xl">🚀</span>
             </div>
             <h1 className="text-5xl font-extrabold tracking-tighter leading-tight">Join the Revolution</h1>
             <p className="mt-6 text-lg font-medium leading-relaxed opacity-80">Discover exclusive deals, personalized recommendations, and a community of millions. Your first order comes with a surprise discount!</p>
         </div>
      </div>
    </div>
  );
}