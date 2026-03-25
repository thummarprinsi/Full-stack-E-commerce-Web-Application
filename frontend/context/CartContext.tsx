"use client";

import { addToCartService,  checkoutService,  clearCartService, fetchCartService, removeCartService, updateCartService } from "@/services/cartService";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { toast } from "react-hot-toast";



interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}


type CartContextType = {
  cart: CartItem[];
  totalPrice: number;
  totalItems: number;
  loading: boolean;
  resetCart: () => void;
  addToCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
    removeFromCart: (productId: string) => Promise<void>;
    clearCart: () => Promise<void>;
      checkout: (userDetails: { name: string; email: string; phone: string; address: string }) => Promise<void>; 

   
};

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
    const [cart, setCart] = useState<any[]>([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [totalItems, setTotalItems] = useState(0);
    const [loading, setLoading] = useState(true);

    const resetCart = () => {
        setCart([]);
        setTotalPrice(0);
        setTotalItems(0);
    }

    const loadCart = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchCartService();
      if (data) {
        setCart(data.cart || []);
        setTotalPrice(data.totalPrice || 0);
        setTotalItems(data.totalItems || 0);
      }
    } catch (error) {
     
    } finally {
      setLoading(false);
    }
  }, []);


    useEffect(() => {
        loadCart();
    }, []);





  const addToCart = async (productId: string) => {
    try {
      await addToCartService(productId);
      toast.success("Product added to cart!"); 
      await loadCart();
    } catch (error: any) {
      const msg = error?.response?.data?.message || "Login required";
      toast.error(msg);
    }
  };




    const updateQuantity = async (productId: string, quantity: number) => {
  
  try {
    await updateCartService(productId, quantity); 
    loadCart();
  } catch (error: any) {
    toast.error("Failed to update quantity");
  }
};



    const removeFromCart = async (productId: string) => {
        try{
            await removeCartService(productId);
            toast.success("Item Removed");
            await loadCart();
        } catch (error: any) {
            toast.error("Could not remove item");
        }
    }




    const clearCart = async () => {
        try{
            await clearCartService();
            toast.success("Cart cleared");
            resetCart();
        }
        catch (error) {
          toast.error("Failed to clear cart");
        } 
    }

    const checkout = async (userDetails: { name: string; email: string; phone: string; address: string }) => {
  try {
    await checkoutService(userDetails);

    toast.success("Order placed successfully! 🎉");
    clearCart();
  } catch (error: any) {
    toast.error(error?.response?.data?.message || "Checkout failed");
  }
};


    




return (
    <CartContext.Provider value={{ cart, totalPrice, totalItems, addToCart, updateQuantity, removeFromCart, clearCart, loading , resetCart ,checkout}}>
        {children}
    </CartContext.Provider>

)
}


export const useCart = () => {
    const context = useContext(CartContext);
    if(!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}

