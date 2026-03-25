"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import api from "@/services/api";



export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { totalItems, resetCart } = useCart();
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await api.get("/auth/me");
        setIsLoggedIn(true);
      } catch (err: any) {
        setIsLoggedIn(false);
      }
    };
    checkAuth();
  }, []);

  const handleLogout = async () => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await api.post("/auth/logout", {});
      toast.success("Logged out");
      setIsLoggedIn(false);
      resetCart();
      router.push("/login");
    } catch {
      toast.error("Logout failed");
    }
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!search.trim()) return;
    router.push(`/products?search=${search}`);
    setMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md border-b py-3" : "bg-white py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        
        <Link href="/" className="text-2xl font-black tracking-tighter uppercase italic">
          Style<span className="text-indigo-600">Hub</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-[13px] font-bold uppercase tracking-widest text-gray-500">
          <Link href="/" className="hover:text-black transition">Home</Link>
          <Link href="/products" className="hover:text-black transition">Shop</Link>
          <Link href="/my-order" className="hover:text-black transition">Orders</Link>
          <Link href="/contact" className="hover:text-black transition">Contact</Link>
        </nav>

        <div className="flex items-center gap-6">
          <form onSubmit={onSearch} className="hidden lg:relative lg:block">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              placeholder="Search..."
              className="w-40 bg-gray-100 border-none rounded-full px-4 py-2 text-xs focus:w-60 transition-all duration-300 outline-none focus:ring-1 focus:ring-black"
            />
          </form>

          <Link href="/cart" className="relative group">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {totalItems}
              </span>
            )}
          </Link>

          {/* PROFILE ICON (Added Here) */}
          {isLoggedIn && (
            <Link href="/profile" className="hover:opacity-70 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
          )}

          <div className="hidden md:block">
            {isLoggedIn ? (
              <button onClick={handleLogout} className="text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-0.5">Logout</button>
            ) : (
              <Link href="/login" className="text-xs font-bold uppercase tracking-widest hover:opacity-60 transition">Login</Link>
            )}
          </div>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-6 bg-black transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`block h-0.5 w-6 bg-black ${menuOpen ? "opacity-0" : ""}`}></span>
              <span className={`block h-0.5 w-6 bg-black transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </div>
          </button>
        </div>
      </div>

      <div className={`fixed inset-0 bg-white z-[99] transition-transform duration-500 ${menuOpen ? "translate-x-0" : "translate-x-full"} md:hidden`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <nav className="flex flex-col gap-8 text-3xl font-black tracking-tighter uppercase italic">
            <Link onClick={() => setMenuOpen(false)} href="/">Home</Link>
            <Link onClick={() => setMenuOpen(false)} href="/products">Shop</Link>
            <Link onClick={() => setMenuOpen(false)} href="/contact">Contact</Link> 
            <Link onClick={() => setMenuOpen(false)} href="/my-order">My Order</Link>
          </nav>
          
          <div className="mt-auto pb-10">
            {isLoggedIn ? (
              <button onClick={handleLogout} className="w-full bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs">LOGOUT</button>
            ) : (
              <Link onClick={() => setMenuOpen(false)} href="/login" className="block text-center w-full bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs">LOGIN</Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}