"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Star, 
  MessageSquare,
  LogOut, 
  X 
} from "lucide-react";
import api from "@/services/api";

type SidebarProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AdminSidebar({ open, setOpen }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const res = await api.get("/auth/me");
        if (res.data.user && res.data.user.role === "admin") {
          setIsLoggedIn(true);
        } else {
          router.replace("/login");
        }
      } catch (err) {
        setIsLoggedIn(false);
        router.replace("/login");
      } finally {
        setChecking(false);
      }
    };
    checkAdmin();
  }, [router]);

  const handleLogout = async () => {
    if (!window.confirm("Are you sure you want to logout?")) return;
    try {
      await api.post("/auth/logout", {});
      toast.success("Logged out successfully");
      router.replace("/login");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const menu = [
    { name: "Dashboard", path: "/admin", icon: <LayoutDashboard size={20} /> },
    { name: "Products", path: "/admin/products", icon: <Package size={20} /> },
    { name: "Orders", path: "/admin/orders", icon: <ShoppingBag size={20} /> },
    { name: "Users", path: "/admin/users", icon: <Users size={20} /> },
    { name: "Reviews", path: "/admin/reviews", icon: <Star size={20} /> },
  ];

  if (checking || !isLoggedIn) return null;

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden transition-opacity"
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-50 top-0 left-0 w-72 bg-white flex flex-col h-screen border-r border-gray-100 shadow-2xl md:shadow-none transition-all duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Logo & Close Button */}
        <div className="px-8 py-8 flex items-center justify-between">
          <h2 className="text-xl font-black uppercase italic tracking-tighter">
            Admin<span className="text-orange-600">Central</span>
          </h2>
          <button onClick={() => setOpen(false)} className="md:hidden p-1 text-gray-400 hover:text-black transition">
            <X size={24} />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          <p className="px-4 text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-4">Main Menu</p>
          {menu.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 group
                ${pathname === item.path
                  ? "bg-orange-600 text-white shadow-lg shadow-orange-200"
                  : "text-gray-500 hover:bg-orange-50 hover:text-orange-600"
                }`}
            >
              <span className={`${pathname === item.path ? "text-white" : "text-gray-400 group-hover:text-orange-600"}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          ))}
          {/* Contact & Support Section (New) */}
          <div className="pt-8">
            <p className="px-4 text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-4">Support & Help</p>
            
            <Link
              href="/admin/contact"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 group
                ${pathname === "/admin/contact"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                  : "text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
              <MessageSquare size={20} className={`${pathname === "/admin/contact" ? "text-white" : "text-gray-400 group-hover:text-blue-600"}`} />
              Contact Us
            </Link>

            
          </div>
      
        </nav>

       

        {/* Logout Section */}
        <div className="p-4 border-t border-gray-50">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-red-500 font-bold text-sm hover:bg-red-50 transition-all duration-300"
          >
            <LogOut size={20} />
            Logout Account
          </button>
        </div>
      </aside>
    </>
  );
}