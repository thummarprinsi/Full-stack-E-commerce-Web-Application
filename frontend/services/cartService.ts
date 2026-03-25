
import api from "./api"

// fetch Cart Items Function

export const fetchCartService = async () => {
 
    const res = await api.get("/cart");
    return res.data.result || { cart: [], totalItems: 0, totalPrice: 0 };
 
};


// add To Cart Function

export const addToCartService = async (productId: string) => {
 
  const res = await api.post("/cart",
    { productId }
  );
    return res.data;
}


// update Cart Item Quantity Function
export const updateCartService = async (productId: string, quantity: number) => {
    const res = await api.put(
     "/cart",
      { productId, quantity }
    );
    return res.data;
  
   
};



// remove Cart Item Function
export const removeCartService = async (productId: string) => {
  
  const res = await api.delete(`/cart/${productId}`);
    return res.data;

}


// clear Cart Function
export const clearCartService = async () => {  
  
  const res = await api.delete("/cart");
    return res.data;
}


export const checkoutService = async (data:{name: string; email: string; phone: string; address: string}) =>{
  
  const res = await api.post("/orders/checkout", data);
    return res.data;
}
