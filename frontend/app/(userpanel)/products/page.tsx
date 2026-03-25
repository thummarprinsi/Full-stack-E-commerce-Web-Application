"use client";

import React, { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/services/api";

type Product = {
  _id: string;
  name: string;
  price: number;
  category: string;
  image?: string | string[]; 
  description: string;
  stock: number;
  isActive: boolean;
};

const priceRanges = [
  { label: "All Prices", min: "", max: "" },
  { label: "Under ₹500", min: 0, max: 499 },
  { label: "₹500 – ₹999", min: 500, max: 999 },
  { label: "₹1000 – ₹1999", min: 1000, max: 1999 },
  { label: "Above ₹2000", min: 2000, max: 999999 },
];

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState(priceRanges[0]);

  const searchParams = useSearchParams();
  const router = useRouter();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  useEffect(() => {
    fetchProducts();
  }, [search, category, priceRange]);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const res = await api.get("/products", {
        params: {
          search,
          category,
          minPrice: priceRange.min,
          maxPrice: priceRange.max,
        },
      });

      setProducts(res.data.data);
    } catch (err) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (cat: string) => {
    router.push(`/products?category=${cat}`);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-12 flex flex-col md:flex-row gap-10 bg-white">
      
      {/*  Sidebar Filters */}
      <aside className="w-full md:w-40 lg:w-50 flex-shrink-0">
        <h2 className="text-[10px] font-black tracking-[0.3em] uppercase mb-8 text-gray-400">
          Filters
        </h2>
        
        <div className="mb-10">
          <h3 className="text-xs font-black uppercase mb-4 tracking-widest">
            Category
          </h3>
          <div className="space-y-3">
            {["", "Men", "Women", "Kids", "Accessories", "Electronics", "Footwear"].map((cat) => (
              <button 
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`block text-[11px] font-bold uppercase tracking-wider transition-all ${
                  category === cat
                    ? "text-blue-600 translate-x-2"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {cat === "" ? "All Items" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <h3 className="text-xs font-black uppercase mb-4 tracking-widest">
            Price Range
          </h3>
          <div className="space-y-3">
            {priceRanges.map((p) => (
              <button 
                key={p.label}
                onClick={() => setPriceRange(p)}
                className={`block text-[11px] font-bold uppercase tracking-wider transition-all ${
                  priceRange.label === p.label
                    ? "text-blue-600 translate-x-2"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/*  Product Grid */}
      <main className="flex-1">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-black italic tracking-tighter uppercase leading-none">
              Catalog
            </h1>
            <p className="text-[10px] text-gray-400 font-bold uppercase mt-2 tracking-[0.2em]">
              {products.length} Products Found
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse bg-gray-100 aspect-[3/4] rounded-sm"></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center border-t border-gray-100">
            <p className="text-xs font-black uppercase tracking-widest text-gray-400">
              Nothing matched your criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((p) => {
              // multi image handle
              const displayImage = Array.isArray(p.image) ? p.image[0] : p.image;

              return (
                <div
                  key={p._id}
                  className="group cursor-pointer"
                  onClick={() => router.push(`/products/${p._id}`)}
                >
                  <div className="relative aspect-[3/4] bg-[#F8F8F8] overflow-hidden mb-4 border border-gray-50">
                    {displayImage ? (
                      <img
                        src={displayImage} // Cloudinary URL for the first image
                        alt={p.name}
                        className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-300">
                        NO IMAGE
                      </div>
                    )}

                    {(!p.isActive || p.stock === 0) && (
                      <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 text-[8px] font-black uppercase tracking-widest">
                        Sold Out
                      </div>
                    )}

                    <button 
                      onClick={() => router.push(`/products/${p._id}`)}
                      className="absolute bottom-0 w-full bg-black text-white py-4 text-[9px] font-black tracking-[0.2em] uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                    >
                      View Details
                    </button>
                  </div>
                  
                  <h3 className="text-[11px] font-black uppercase tracking-tight text-gray-900 mb-1 truncate">
                    {p.name}
                  </h3>
                  <p className="text-[13px] font-black italic text-gray-900">
                    ₹{p.price.toLocaleString()}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}