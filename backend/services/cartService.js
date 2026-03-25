import { Signin } from "../Models/signin.js";
import { Product } from "../Models/product.js";



// Service to add product to cart
export const addToCartService = async (userId, productId) => {
    const user = await Signin.findById(userId);
    if (!user) throw new Error("User not found");
    

    const product = await Product.findById(productId);
    if (!product) {
        return { success: false, message: "Product not found" };
    }
    if(!product.isActive){
        return { success: false, message: "Product is not active" };
    }
    
    const existingCartItem = user.cart.find(item => item.productId.toString() === productId);
    if (existingCartItem) {
        existingCartItem.quantity += 1;
    }
    else {
        user.cart.push({ productId: productId, quantity: 1 });
    }
    await user.save();
    return { success: true, message: "Product added to cart successfully" };
};



//GET cart 
export const getCartService = async (userId) => {
  const user = await Signin.findById(userId).populate(
    "cart.productId",
    "name price image isActive stock"
  );

  if (!user) throw new Error("User not found");

  // Remove deleted or null products
  const validCart = user.cart.filter(item => item.productId);

  validCart.forEach(item => {
 if (Array.isArray(item.productId.image)) {
      item.productId.image = item.productId.image[0]; // પહેલી ઈમેજ લો
    }
});
  const totalItems = validCart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = validCart.reduce(
    (total, item) => total + item.quantity * (item.productId.price || 0),
    0
  );

  return {
    cart: validCart,
    totalItems,
    totalPrice
  };
};

//increment/decrement item quantity in cart
export const updateCartService = async (userId, productId, quantity) => {
    const user = await Signin.findById(userId);
    if (!user) throw new Error("User not found");

    const product = await Product.findById(productId);
    if (!product) {
        return { success: false, message: "Product not found" };
    }

    if (!product.isActive) {
        return { success: false, message: "Product is not active" };
    }

    if (quantity < 0) {
        return { success: false, message: "Quantity cannot be negative" };
    }

    const cartItem = user.cart.find(item => item.productId.toString() === productId);
    if (!cartItem) {
        return { success: false, message: "Product not found in cart" };
    }

    if (quantity === 0) {
        user.cart = user.cart.filter(item => item.productId.toString() !== productId);
    } else {
        cartItem.quantity = quantity;
    }

    await user.save();

    // Return in proper format for frontend
    return {
        success: true,
        cart: user.cart,
        totalItems: user.cart.reduce((sum, item) => sum + item.quantity, 0),
        totalPrice: user.cart.reduce((sum, item) => {
            return sum + item.quantity * (item.productId.price || 0);
        }, 0)
    };
};




//Remove item from cart
export const removeCartService = async (userId, productId) => {
    const user = await Signin.findById(userId);
    if (!user) throw new Error("User not found");

    user.cart = user.cart.filter(item => item.productId.toString() !== productId);
    await user.save();
   return { success: true, message: "Product removed from cart successfully"}
};




//clear cart
export const clearCartService = async (userId) => {
    const user = await Signin.findById(userId);
    if (!user) throw new Error("User not found");

    user.cart = [];
    await user.save();
    return { success: true, message: "Cart cleared successfully" };
};



