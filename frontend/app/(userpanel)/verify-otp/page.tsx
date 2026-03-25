"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import api from "@/services/api";
import { toast } from "react-hot-toast";
import { AxiosError } from "axios";

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (val: string, index: number) => {
    if (isNaN(Number(val))) return; 
    
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    
    if (val !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
  
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalOtp = otp.join("");
    if (finalOtp.length < 6) {
      toast.error("Please enter 6 digit OTP");
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/verify-otp", { email, otp: finalOtp });
      if (res.data.success) {
        toast.success("Account verified! You can login now.");
        router.push("/login");
      }
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err.response?.data.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white p-6">
      <div className="max-w-md w-full text-center">
        <div className="mb-10">
          <h2 className="text-4xl font-black tracking-tighter uppercase italic mb-2">Verify Email</h2>
          <p className="text-gray-500 font-medium">
            Sent to <span className="text-black font-bold">{email}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-between gap-2">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                ref={(el: HTMLInputElement | null) => {
                   inputRefs.current[index] = el;
                }}
                value={data}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-full h-14 border-2 border-gray-100 rounded-xl text-center text-xl font-bold focus:border-black focus:ring-0 transition-all outline-none bg-gray-50"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-4 rounded-xl font-bold tracking-widest hover:bg-gray-900 transition-all disabled:opacity-50 active:scale-95 shadow-xl shadow-gray-200"
          >
            {loading ? "VERIFYING..." : "ACTIVATE ACCOUNT"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-black"></div>
        </div>
    }>
      <VerifyOtpContent />
    </Suspense>
  );
}