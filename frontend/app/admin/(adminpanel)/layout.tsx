"use client";

import AdminSidebar from "@/components/adminlayout/Sidebar";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { Menu, Loader2 } from "lucide-react"; 
import api from "@/services/api";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        await api.get("/auth/me");
        setLoading(false);
      } catch (error) {
        router.replace("/login");
      }
    };
    checkAdmin();
  }, [router]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin mb-2" />
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">Verifying Admin Access...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#f3f4f9]">
      
      {/* Sidebar - Passing open state to handle mobile visibility */}
      <AdminSidebar open={open} setOpen={setOpen} />

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden relative">

        {/* 🔹 Topbar: Meesho Style Header */}
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm border-b md:px-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setOpen(true)} 
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition"
            >
              <Menu size={24} className="text-gray-700" />
            </button>
            <h1 className="text-lg md:text-xl font-black uppercase italic tracking-tighter">
               Admin <span className="text-orange-600">Dashboard</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
             <div className="hidden md:block text-right">
                <p className="text-[10px] font-black uppercase text-gray-400">Status</p>
                <p className="text-xs font-bold text-green-600 flex items-center gap-1">
                   <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online
                </p>
             </div>
             <div className="w-10 h-10 bg-orange-100 border border-orange-200 rounded-full flex items-center justify-center font-black text-orange-600 shadow-inner">
                A
             </div>
          </div>
        </header>

        {/* 🔹 Main Area with Smooth Scroll */}
        <main className="p-4 md:p-10 overflow-y-auto bg-[#f3f4f9] custom-scrollbar">
          <div className="max-w-7xl mx-auto">
             {children}
          </div>
        </main>

      </div>
    </div>
  );
}