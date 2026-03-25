"use client";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "react-hot-toast";
import api from "@/services/api";
import { CartProvider } from "@/context/CartContext";

export default function UserPanelLayout({ children }: { children: React.ReactNode }) {
  
  const router = useRouter();
  const pathname = usePathname();

  //  Public pages (Home, Product list, Product detail)
  const publicPages = ["/", "/products","/forgot-password","/reset-password","/verify-otp","/login","/signup"];

  useEffect(() => {
    const checkUser = async () => {
      try {
        //  Public pages → skip auth check
        if (
          publicPages.some(
            (page) => pathname === page || pathname.startsWith("/products/")
          )
        ) {
          
          return;
        }

        // 🔹 Protected pages → check auth from backend
        await api.get("/auth/me");
       
      } catch (err) {
       
        toast.error("Please login first");
        router.replace("/login"); // not logged in → redirect
      }
    };

    checkUser();
  }, [pathname, router]);

  

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <CartProvider>
        
        {/* Navbar top */}
        <Navbar />

        
          {/* Main content grows */}
        <main className="flex-1 mx-auto pt-16">{children}</main>

        {/* Footer at bottom */}
        
        <Footer />
        </CartProvider>
     
    </div>
  );
}