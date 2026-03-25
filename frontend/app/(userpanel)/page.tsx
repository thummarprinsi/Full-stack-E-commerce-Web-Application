"use client";

import { useState, useEffect } from "react";

import { useRouter } from "next/navigation";
import api from "@/services/api";

const categories = [
  { name: "Men", img: "/images/blackt-shirt_1.avif" },
  { name: "Women", img: "/images/bluejeans_1.avif" },
  { name: "Kids", img: "/images/kids.webp" },
  { name: "Accessories", img: "/images/acc.jpg" },
  { name: "Electronics", img: "/images/phone.avif" },
  { name: "Footwear", img: "/images/footware.jpg" },
];

const banners = [
  { url: "/images/banner1.webp", title: "New Season Drops", sub: "UP TO 50% OFF" },
  { url: "/images/banner2.jpg", title: "Flash Sale Live", sub: "LIMITED TIME ONLY" },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [latestProducts, setLatestProducts] = useState([]); 
  const [current, setCurrent] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Featured Products
        const featRes = await api.get("/products", { params: { isFeatured: true } });
        setFeatured(featRes.data.data || []);

        // Latest Products
        const allRes = await api.get("/products");
        setLatestProducts(allRes.data.data.slice(0, 6) || []);
      } catch (err) { console.log("Error fetching data", err); }
    };
    fetchData();

    const timer = setInterval(() => setCurrent((p) => (p + 1) % banners.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const handleCategoryClick = (catName: string) => {
    router.push(`/products?category=${catName}`);
  };

  return (
    <div className="max-w-[1500px] mx-auto bg-[#f8f9fa] overflow-x-hidden font-sans lg:w-screen overflow-auto">
      
      {/*  SECTION 1: STORY BAR */}
      <div className="bg-white w-screen border-b sticky top-0 z-[100] shadow-sm overflow-x-auto no-scrollbar lg:w-full">
        <div className="flex gap-4 md:gap-10 p-3 md:p-4 px-4 min-w-max md:justify-center">
          {categories.map((cat, i) => (
            <div key={i} onClick={() => handleCategoryClick(cat.name)} className="flex flex-col items-center gap-1 cursor-pointer group min-w-[65px] md:min-w-[80px]">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-orange-500 p-[2px] transition-transform active:scale-90 shadow-md">
                <img src={cat.img} className="w-full h-full object-cover rounded-full bg-gray-50" alt={cat.name} />
              </div>
              <span className="text-[9px] md:text-[11px] font-black text-gray-700 uppercase tracking-tighter">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/*  SECTION 2: HERO SLIDER */}
      <section className="relative h-[250px] md:h-[550px] w-screen overflow-hidden bg-black">
        {banners.map((b, i) => (
          <div key={i} className={`absolute inset-0 transition-all duration-1000 ${current === i ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}>
            <img src={b.url} className="w-full h-full object-cover opacity-60 md:opacity-75" alt="" />
            <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-24 text-white">
               <span className="text-orange-500 font-black tracking-widest text-[10px] md:text-xs mb-2 uppercase">Exclusive Edition</span>
               <h2 className="text-3xl md:text-7xl font-black uppercase italic leading-none mb-4 drop-shadow-lg">{b.title}</h2>
               <p className="text-[10px] md:text-xl font-bold text-gray-200 uppercase tracking-widest mb-8">{b.sub}</p>
               <button onClick={() => router.push('/products')} className="bg-white text-black px-6 py-3 md:px-12 md:py-4 font-black text-[10px] uppercase rounded-sm w-fit shadow-xl hover:bg-orange-500 hover:text-white transition-all">Shop Now</button>
            </div>
          </div>
        ))}
      </section>

      {/*  SECTION 3: CATEGORY GRID (OVERLAP) */}
      <section className="mx-auto w-full px-4 -mt-10 md:-mt-24 relative z-30 ">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {categories.slice(0, 4).map((cat, i) => (
            <div key={i} onClick={() => handleCategoryClick(cat.name)} className="bg-white p-3 md:p-6 shadow-xl rounded-sm cursor-pointer group hover:-translate-y-2 transition-all">
              <h3 className="text-[11px] md:text-lg font-black mb-3 text-gray-800 uppercase italic tracking-tighter">Best of {cat.name}</h3>
              <div className="aspect-square bg-gray-50 overflow-hidden">
                <img src={cat.img} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="" />
              </div>
              <div className="flex justify-between items-center mt-3 md:mt-5 font-black uppercase text-[9px] md:text-[11px] text-blue-600">
                <span>Explore</span>
                <span className="text-gray-300 group-hover:text-blue-600">→</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/*  SECTION 4: FEATURED PICKS */}
      <section className="w-screen mx-auto px-4 py-16 md:py-24 lg:w-full">
        <div className="flex items-end justify-between mb-10 border-l-8 border-orange-500 pl-4">
          <div>
            <h2 className="text-2xl md:text-5xl font-black uppercase italic tracking-tighter text-gray-900 leading-none">Featured</h2>
            <p className="text-[9px] md:text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-1">Our Top Recommendations</p>
          </div>
          <button onClick={() => router.push('/products')} className="text-[10px] font-black uppercase border-b-2 border-black pb-1">View All</button>
        </div>

        <div className="flex gap-4 md:gap-8 overflow-x-auto no-scrollbar pb-10">
          {featured.map((p: any) => (
            <div key={p._id} onClick={() => router.push(`/products/${p._id}`)} className="w-[220px] md:w-[320px] flex-shrink-0 bg-white p-4 shadow-sm hover:shadow-2xl transition-all group cursor-pointer border border-gray-100">
              <div className="relative h-[200px] md:h-[300px] bg-[#f9f9f9] overflow-hidden mb-4 rounded-sm">
                <img src={p.image[0]} className="w-full h-full object-contain group-hover:scale-105 transition" alt={p.name} />
              </div>
              <h4 className="text-xs md:text-sm font-black uppercase truncate text-gray-800">{p.name}</h4>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-base md:text-2xl font-black italic">₹{p.price.toLocaleString()}</span>
                <span className="text-[10px] text-gray-400 line-through font-bold tracking-tighter">₹{p.price + 999}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/*  SECTION 5: IMPACT SALE BANNER */}
      <section className="max-w-[1500px] mx-auto px-4 mb-20">
        <div className="relative h-[300px] md:h-[450px] bg-black rounded-sm overflow-hidden flex items-center group">
          <img src="/images/banner3.webp" className="absolute inset-0 w-full h-full object-cover opacity-50 transition duration-1000 group-hover:scale-105" alt="Sale" />
          <div className="relative z-10 p-8 md:p-20 text-white max-w-xl">
            <h3 className="text-4xl md:text-7xl font-black italic uppercase leading-tight mb-6">Biggest<br/>Flash Sale</h3>
            <p className="text-[11px] md:text-lg font-bold tracking-[0.2em] mb-10 text-orange-400 uppercase">Save Big On Your Favorites</p>
            <button onClick={() => router.push('/products')} className="bg-white text-black px-10 py-4 font-black text-[10px] uppercase tracking-widest hover:bg-orange-500 hover:text-white transition">Explore Deals</button>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        </div>
      </section>

      {/*  SECTION 6: NEW IN STORE (Latest Products) */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-[1440px] mx-auto">
            <h2 className="text-2xl md:text-5xl font-black uppercase italic text-center mb-12 tracking-tighter">New In Store</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {latestProducts.map((p: any) => (
                    <div key={p._id} onClick={() => router.push(`/products/${p._id}`)} className="group cursor-pointer">
                        <div className="aspect-[3/4] bg-gray-50 rounded-sm overflow-hidden mb-3 border border-gray-100">
                            <img src={p.image[0]} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt="" />
                        </div>
                        <h5 className="text-[9px] font-black uppercase truncate group-hover:text-orange-600 transition">{p.name}</h5>
                        <p className="text-sm font-black italic text-gray-900">₹{p.price}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/*  SECTION 7: THE TRUST ZONE (Clean White Theme) */}
      <section className="bg-gray-100 py-16 px-4 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {[
            { t: "Fast Shipping", s: "48H Delivery", i: "⚡", c: "text-orange-500" },
            { t: "Safe Payments", s: "SSL Secure", i: "🛡️", c: "text-blue-500" },
            { t: "Easy Returns", s: "7 Days Window", i: "🔄", c: "text-green-500" },
            { t: "Pure Trust", s: "Verified Store", i: "💎", c: "text-purple-500" }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 border border-gray-50 rounded-xl hover:shadow-md transition">
              <span className={`text-4xl md:text-5xl mb-4 ${item.c}`}>{item.i}</span>
              <h4 className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-1 text-gray-800">{item.t}</h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase">{item.s}</p>
            </div>
          ))}
        </div>
      </section>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}