"use client";

import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { loadRazorpay } from "@/utils/loadRazorpay";
import api from "@/services/api";

export default function CheckoutPage() {
  const { cart = [], totalPrice = 0, clearCart } = useCart();
  const router = useRouter();
  
  const [address, setAddress] = useState({ name: "", phone: "", street: "", city: "", pincode: "" });
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>, field: string) => {
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, ""); 
    setAddress({ ...address, [field]: value });
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>, field: string, limit: number) => {
    const value = e.target.value.replace(/\D/g, ""); 
    if (value.length <= limit) {
      setAddress({ ...address, [field]: value });
    }
  };

  const validateForm = () => {
    if (!address.name || !address.phone || !address.street || !address.city || !address.pincode) {
      toast.error("Please fill all shipping details");
      return false;
    }
    if (address.phone.length !== 10) {
      toast.error("Enter valid 10 digit mobile number");
      return false;
    }
    if (address.pincode.length !== 6) {
      toast.error("Enter valid 6 digit pincode");
      return false;
    }
    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) return;
    if (cart.length === 0) return toast.error("Cart is empty");

    setIsProcessing(true);
    try {
      if (paymentMethod === "cod") {
        const res = await api.post(
          "/orders/checkout",
          {
            phone: address.phone,
            address: `${address.street}, ${address.city}, ${address.pincode}`,
            paymentMethod: "cod"
          }

        );

        if (res.data.success) {
          toast.success("Order Placed Successfully! 🚀");
          clearCart();
          router.push("/my-order");
        }
        return;
      }

      const resScript = await loadRazorpay();
      if (!resScript) return toast.error("Razorpay SDK failed to load");

      const { data } = await api.post(
        "/orders/razorpay-order",
        { amount: totalPrice }
       
      );

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
        amount: data.order.amount,
        currency: "INR",
        name: "Luxury Store",
        description: "Order Payment",
        order_id: data.order.id,
        handler: async function (response: any) {
          try {
            await api.post(
              "/orders/verify-payment",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                phone: address.phone,
                address: `${address.street}, ${address.city}, ${address.pincode}`,
                totalAmount: totalPrice,
              }
            );
            toast.success("Payment Successful! 📦");
            clearCart();
            router.push("/my-order");
          } catch (err: any) {
            console.log("ghevfyu",err)
            toast.error("Verification failed!");
          }
        },
        prefill: { name: address.name, contact: address.phone },
        theme: { color: "#000000" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();

    } catch (error: any) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) return <div className="h-screen flex items-center justify-center font-black uppercase italic tracking-tighter text-2xl md:text-4xl">Cart is empty</div>;

  return (
    <div className="bg-white">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        
        <div className="p-6 md:p-16 lg:p-24 bg-white order-2 lg:order-1">
          <button onClick={() => router.back()} className="text-[10px] font-black uppercase tracking-widest mb-8 md:mb-12 flex items-center gap-2 text-gray-400 hover:text-black transition">← Back</button>
          <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter mb-10 md:mb-16">Checkout</h1>
          
          <div className="space-y-8 md:space-y-12">
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              <div className="relative border-b-2 border-gray-100 focus-within:border-black transition-all py-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">Recipient Name</label>
                <input type="text" className="w-full bg-transparent outline-none font-bold py-1 text-sm md:text-base" placeholder="Full Name" 
                  value={address.name} onChange={(e) => handleTextChange(e, "name")} />
              </div>
              <div className="relative border-b-2 border-gray-100 focus-within:border-black transition-all py-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">Phone Number</label>
                <input type="text" className="w-full bg-transparent outline-none font-bold py-1 text-sm md:text-base font-mono" placeholder="10 Digits" 
                  value={address.phone} onChange={(e) => handleNumberChange(e, "phone", 10)} />
              </div>
              <div className="md:col-span-2 relative border-b-2 border-gray-100 focus-within:border-black transition-all py-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">Street Address</label>
                <input type="text" className="w-full bg-transparent outline-none font-bold py-1 text-sm md:text-base" placeholder="House No, Area, Landmark" 
                  value={address.street} onChange={(e)=>setAddress({...address, street: e.target.value})} />
              </div>
              <div className="relative border-b-2 border-gray-100 focus-within:border-black transition-all py-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">City</label>
                <input type="text" className="w-full bg-transparent outline-none font-bold py-1 text-sm md:text-base" placeholder="City"
                  value={address.city} onChange={(e) => handleTextChange(e, "city")} />
              </div>
              <div className="relative border-b-2 border-gray-100 focus-within:border-black transition-all py-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-gray-400">Pincode</label>
                <input type="text" className="w-full bg-transparent outline-none font-bold py-1 text-sm md:text-base font-mono" placeholder="6 Digits"
                  value={address.pincode} onChange={(e) => handleNumberChange(e, "pincode", 6)} />
              </div>
            </section>

            <section>
              <h2 className="text-[10px] font-black uppercase tracking-widest mb-6 md:mb-8 text-gray-400">Payment Method</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div onClick={() => setPaymentMethod("online")} className={`p-5 md:p-6 border-2 cursor-pointer transition-all rounded-2xl ${paymentMethod === 'online' ? 'border-black bg-black text-white' : 'border-gray-100'}`}>
                   <p className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em]">Pay Online</p>
                </div>
                <div onClick={() => setPaymentMethod("cod")} className={`p-5 md:p-6 border-2 cursor-pointer transition-all rounded-2xl ${paymentMethod === 'cod' ? 'border-black bg-black text-white' : 'border-gray-100'}`}>
                   <p className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em]">Cash on Delivery</p>
                </div>
              </div>
            </section>

            <button 
              disabled={isProcessing}
              onClick={handlePlaceOrder}
              className={`w-full py-5 md:py-6 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs rounded-full transition-all active:scale-95 shadow-xl ${isProcessing ? 'bg-gray-300' : 'bg-black text-white'}`}
            >
              {isProcessing ? "Processing..." : paymentMethod === "cod" ? "Place Order" : `Pay ₹${totalPrice.toLocaleString()}`}
            </button>
          </div>
        </div>

        <div className="lg:flex flex-col bg-[#0a0a0a] text-white p-8 md:p-16 lg:p-24 justify-center relative overflow-hidden order-1 lg:order-2">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] mb-8 md:mb-12 text-gray-600">Order Summary</h2>
          <div className="space-y-6 md:space-y-8 max-h-[40vh] md:max-h-[50vh] overflow-y-auto pr-4 custom-scrollbar">
            {cart.map((item: any) => (
              <div key={item.productId?._id} className="flex gap-4 md:gap-6 items-center">
                <div className="w-16 h-20 md:w-20 md:h-24 bg-white/5 rounded-lg border border-white/10 p-2 shrink-0">
                  <img src={Array.isArray(item.productId?.image) ? item.productId?.image[0] : item.productId?.image} className="w-full h-full object-cover mix-blend-screen opacity-70" alt={item.productId?.name} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[10px] md:text-[11px] font-black uppercase tracking-widest truncate">{item.productId?.name}</h3>
                  <p className="text-[9px] text-gray-600 font-bold uppercase">Qty: {item.quantity}</p>
                </div>
                <p className="text-base md:text-lg font-black italic whitespace-nowrap">₹{(item.productId?.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 md:mt-16 pt-8 md:pt-10 border-t border-white/5 flex justify-between items-center text-2xl md:text-4xl font-black italic tracking-tighter">
            <span className="text-gray-600 uppercase text-[9px] md:text-[10px] not-italic font-bold tracking-[0.3em]">Total Payable</span>
            <span>₹{totalPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}