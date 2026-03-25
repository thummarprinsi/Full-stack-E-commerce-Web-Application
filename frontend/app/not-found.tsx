"use client";

import Link from "next/link";
import { ArrowLeft, Search, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[90vh] bg-white flex flex-col items-center justify-center px-6">
      {/* 🔹 Large Background Text (Watermark style) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <h1 className="text-[30vw] font-black uppercase italic leading-none">
          404
        </h1>
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-2xl">
        {/* 🔹 Error Code Label */}
        <div className="inline-flex items-center gap-3 bg-black text-white px-6 py-2 rounded-full shadow-2xl">
          <div className="w-2 h-2 bg-red-500 animate-pulse rounded-full"></div>
          <span className="text-[10px] font-black uppercase tracking-[0.4em]">
            Error Code: 404 / Missing
          </span>
        </div>

        {/* 🔹 Main Heading */}
        <div className="space-y-4">
          <h2 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter leading-none text-black">
            The Piece Is <br />
            <span className="text-gray-300">Unreachable.</span>
          </h2>
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest max-w-md mx-auto leading-relaxed">
            The page you are looking for has been archived, moved, or never existed in this collection.
          </p>
        </div>

        {/* 🔹 Quick Links / Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-10">
          <Link 
            href="/" 
            className="flex items-center justify-center gap-4 bg-black text-white py-6 px-10 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] hover:bg-gray-800 transition-all group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" />
            Return to Store
          </Link>
          
          <Link 
            href="/products" 
            className="flex items-center justify-center gap-4 border-2 border-black text-black py-6 px-10 rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all group"
          >
            <ShoppingBag size={16} />
            Browse Catalog
          </Link>
        </div>

        {/* 🔹 Footer Tag */}
        <div className="pt-20">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">
            © 2026 Your Brand / Digital Experience
          </p>
        </div>
      </div>
    </div>
  );
}