"use client";

import { useState } from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleJoin = () => {
    if (email.includes("@")) {
   
      setEmail("");
      setStatus("Thanks for subscribing! ✨");
      
     
      setTimeout(() => setStatus(""), 3000);
    } else {
      setStatus("Please enter a valid email.");
      setTimeout(() => setStatus(""), 3000);
    }
  };

  return (
    <footer className="bg-black text-white mt-20">
      <div className="mx-auto max-w-[1400px] px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          
          {/* Brand & Mission */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-black tracking-tighter uppercase italic mb-6">StyleHub</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs font-medium">
              We provide the most premium shopping experience with a focus on modern design and high-speed performance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[12px] font-black uppercase tracking-[0.2em] mb-6 text-gray-300">Explore</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Latest Products</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Shopping Cart</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Get in Touch</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[12px] font-black uppercase tracking-[0.2em] mb-6 text-gray-300">Company</h3>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Return Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Store Locator</li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h3 className="text-[12px] font-black uppercase tracking-[0.2em] mb-6 text-gray-300">Newsletter</h3>
            <p className="text-sm text-gray-400 mb-4 font-medium">Subscribe to get special offers and news.</p>
            <div className="flex flex-col gap-2">
              <div className="flex">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address" 
                  className="bg-white/5 border border-white/10 px-4 py-2 text-sm outline-none focus:border-white transition-all w-full text-white"
                />
                <button 
                  onClick={handleJoin}
                  className="bg-white text-black px-6 py-2 text-xs font-bold uppercase tracking-tighter hover:bg-gray-200 transition-colors"
                >
                  Join
                </button>
              </div>
              {/* Success/Error Message */}
              {status && (
                <p className={`text-[10px] font-black tracking-widest uppercase italic ${status.includes("valid") ? "text-red-400" : "text-green-400"}`}>
                  {status}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">
            © {new Date().getFullYear()} StyleHub Inc. All Rights Reserved.
          </div>
          
          <div className="flex gap-6 text-gray-500">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1 transition-all duration-300">
              <Instagram size={20} strokeWidth={2} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1 transition-all duration-300">
              <Twitter size={20} strokeWidth={2} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-white hover:-translate-y-1 transition-all duration-300">
              <Facebook size={20} strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}