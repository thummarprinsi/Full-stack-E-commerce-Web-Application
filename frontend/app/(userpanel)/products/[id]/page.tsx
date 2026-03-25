"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useCart } from "@/context/CartContext";
import api from "@/services/api";
import { Star, ChevronRight, ChevronLeft } from "lucide-react"; // આ ચિન્હો ઉમેર્યા છે

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0); // મેઈન ઈમેજ માટે

  const fetchProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      const productData = res.data.data;
      setProduct(productData);

      const relatedRes = await api.get("/products", {
        params: { category: productData.category },
      });
      setRelatedProducts(relatedRes.data.data.filter((p: any) => p._id !== productData._id).slice(0, 4));
    } catch {
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProduct();
  }, [id]);

  const handleBuyNow = async () => {
    try {
      await addToCart(product._id);
      router.push("/checkout");
    } catch (error) {
      toast.error("Process failed, try again");
    }
  };

  if (loading) return <div className="py-20 text-center text-xs font-black uppercase tracking-[0.4em] animate-pulse">Initializing...</div>;
  if (!product) return <div className="py-20 text-center uppercase font-black">Product not found</div>;

  return (
    <div className="bg-white">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        
        <div className="mb-10">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Shop / {product.category} / {product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/*  Multiple Image Gallery Area (7 cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
           
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-24">
              {product.image.map((img: string, idx: number) => (
                <div 
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-square w-20 md:w-full border-2 cursor-pointer transition-all ${activeImage === idx ? "border-black" : "border-transparent opacity-60"}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

           
            <div className="flex-1 bg-[#F8F8F8] aspect-[4/5] overflow-hidden border border-gray-100 relative group">
              <img
                src={product.image[activeImage]} // Cloudinary URL 
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/*  Info Area (5 cols) */}
          <div className="lg:col-span-5 flex flex-col sticky top-32">
            <div className="mb-8 border-b border-gray-100 pb-8">
              


              <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase leading-tight mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-6 mb-6">
                <span className="text-2xl font-black italic tracking-tighter">₹{product.price.toLocaleString()}</span>
                <span className={`text-[10px] font-black uppercase px-3 py-1 tracking-widest ${product.stock > 0 ? "bg-black text-white" : "bg-red-600 text-white"}`}>
                  {product.stock > 0 ? "In Stock" : "Sold Out"}
                </span>
              </div>

              <p className="text-gray-500 text-sm leading-relaxed mb-6 font-medium">
                {product.description}
              </p>

               {/*  Ratings Display */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-orange-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.round(product.averageRating) ? "currentColor" : "none"} />
                  ))}
                </div>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">({product.totalReviews || 0} Reviews)</span>
              </div>
            </div>


            {/*  Buttons */}
            <div className="space-y-4 mb-10">
              <button
                disabled={!product.isActive || product.stock === 0}
                onClick={() => addToCart(product._id)}
                className="w-full bg-black text-white py-5 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-gray-800 transition disabled:bg-gray-200"
              >
                Add to Shopping Bag
              </button>
              <button 
                disabled={!product.isActive || product.stock === 0}
                className="w-full border-2 border-black text-black py-5 text-[11px] font-black uppercase tracking-[0.3em] hover:bg-black hover:text-white transition"
                onClick={handleBuyNow}
              >
                Buy It Now
              </button>
            </div>
          </div>
        </div>

        {/*  Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32 pt-16 border-t border-gray-100">
            <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-10">Similar Essentials</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((p) => (
                <div key={p._id} className="group cursor-pointer" onClick={() => router.push(`/products/${p._id}`)}>
                  <div className="aspect-[3/4] bg-[#F8F8F8] overflow-hidden mb-4 border border-gray-50">
                    <img
                      src={p.image[0]} 
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                  </div>
                  <h3 className="text-[10px] font-black uppercase tracking-tight truncate">{p.name}</h3>
                  <p className="text-xs font-black italic">₹{p.price.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}