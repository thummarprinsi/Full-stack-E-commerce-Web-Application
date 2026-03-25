"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

const CartPage = () => {
  const { cart, totalPrice, updateQuantity, removeFromCart, clearCart, loading } = useCart();
  const router = useRouter();

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-black rounded-full animate-spin"></div>
      </div>
    </div>
  );

  if (!cart || cart.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fafafa] px-6 text-center">
      <div className="text-6xl md:text-[120px] font-black text-gray-100 absolute select-none opacity-50 md:opacity-100">EMPTY</div>
      <h1 className="text-2xl md:text-3xl font-black uppercase italic relative z-10 tracking-tighter">Your Bag is Empty</h1>
      <button onClick={() => router.push("/products")} className="mt-8 bg-black text-white px-8 md:px-10 py-4 font-bold uppercase tracking-widest hover:scale-105 transition-transform relative z-10 text-sm">Start Shopping</button>
    </div>
  );

  return (
    <div className="bg-[#fcfcfc] pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-16 md:pt-24">
        <div className="flex items-baseline justify-between mb-10 md:mb-16 border-b-2 border-black pb-4">
          <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">My Bag</h1>
          <p className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest">[{cart.length} Items]</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          {/* LEFT: Item Cards */}
          <div className="lg:col-span-8 space-y-6 md:space-y-8">
            {cart.map((item: any) => (
              <div key={item.productId._id} className="group bg-white border border-gray-100 p-4 md:p-6 flex flex-col sm:flex-row gap-6 md:gap-8 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 rounded-2xl">
                <div className="w-full sm:w-32 md:w-48 aspect-square bg-[#f9f9f9] overflow-hidden rounded-xl border border-gray-50 shrink-0">
                  <img src={Array.isArray(item.productId.image) ? item.productId.image[0] : item.productId.image} 
                  className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700" alt={item.productId.name} />
                </div>

                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h2 className="text-lg md:text-xl font-black uppercase tracking-tight mb-1">{item.productId.name}</h2>
                      <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">{item.productId.category}</p>
                    </div>
                    <p className="text-xl md:text-2xl font-black italic whitespace-nowrap">₹{(item.productId.price * item.quantity).toLocaleString()}</p>
                  </div>

                  <div className="flex items-center justify-between mt-6 md:mt-8">
                    <div className="flex items-center bg-gray-50 rounded-full p-1 border border-gray-100">
                      <button onClick={() => updateQuantity(item.productId._id, item.quantity - 1)} disabled={item.quantity === 1} className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition font-bold disabled:opacity-20">—</button>
                      <span className="px-4 md:px-6 text-sm font-black">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId._id, item.quantity + 1)} className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition font-bold">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.productId._id)} className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-red-400 hover:text-red-600 border-b border-transparent hover:border-red-600 transition-all">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Summary Box */}
          <div className="lg:col-span-4 mt-4 lg:mt-0">
            <div className="sticky top-24 md:top-32 bg-black text-white p-8 md:p-10 rounded-[2rem] shadow-2xl overflow-hidden relative">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 md:mb-10 text-gray-400">Checkout Summary</h2>
              <div className="space-y-4 md:space-y-6 mb-8 md:mb-10 text-sm">
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-400 uppercase tracking-widest text-[11px]">Subtotal</span>
                  <span className="font-bold">₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="text-gray-400 uppercase tracking-widest text-[11px]">Shipping</span>
                  <span className="text-green-400 uppercase font-black">Free</span>
                </div>
                <div className="flex justify-between pt-4 text-2xl md:text-3xl font-black italic tracking-tighter">
                  <span>Total</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
              </div>
              <button onClick={() => router.push("/checkout")} className="w-full bg-white text-black py-4 md:py-5 font-black uppercase tracking-[0.2em] text-[11px] rounded-xl hover:bg-gray-100 transition-all active:scale-95">Secure Checkout</button>
              <button onClick={clearCart} className="w-full mt-4 py-2 text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition">Clear Entire Bag</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;