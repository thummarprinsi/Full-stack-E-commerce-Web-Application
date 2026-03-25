
import razorpay from "../config/razorpay.js";
import { Order } from "../Models/order.js"
import { Product } from "../Models/product.js"
import { Signin } from "../Models/signin.js"




export const checkoutOrderService = async (userId, contactInfo) => {
  const user = await Signin.findById(userId);
  if (!user) throw new Error("User not found");
  if (!user.cart || user.cart.length === 0) throw new Error("Cart is empty");

  let orderItems = [];
  let totalAmount = 0;

  for (const cartItem of user.cart) {
    const pId = cartItem.productId._id ? cartItem.productId._id.toString() : cartItem.productId.toString();
  
  const product = await Product.findById(pId);

  if (!product) {
    throw new Error("Product not found");
  }
    //  stock check
    if (product.stock < cartItem.quantity) {
      throw new Error(`Not enough stock for ${product.name}`);
    }

    //  reduce stock at order time
    product.stock = product.stock - cartItem.quantity;

    if (product.stock === 0) {
      product.isActive = false;
    }

    await product.save();

    totalAmount += product.price * cartItem.quantity;

    orderItems.push({
      product: product._id,
      name: product.name,
      image: Array.isArray(product.image) ? product.image : [product.image],
      price: product.price,
      quantity: cartItem.quantity,
    });
  }

  const order = await Order.create({
    user: user._id,
    userInfo: { name: user.name, email: user.email },
    contact: contactInfo,
    items: orderItems,
    totalAmount,
    status: "pending",
    paymentStatus: "pending",
    paymentDetails: { method: "cod" },
  });

  user.cart = [];
  await user.save();

  return { success: true, data: order };
};



// Razorpay order
export const createRazorpayOrderService = async (totalAmount) => {
  const options = {
    amount: totalAmount * 100,
    currency: "INR",
    receipt: "order_" + Date.now(),
  };
  return await razorpay.orders.create(options);
};



export const getAllOrdersService = async () => {
    const orders = await Order.find().populate("user", "name email").sort({createdAt:-1})
    return{success:true, data:orders}
}


export const updateOrderStatusService = async (orderId, status) => {
  const allowedStatus = ["pending","confirmed","shipped","delivered","cancelled"];

  if (!allowedStatus.includes(status)) {
    throw new Error("Invalid order status");
  }

  const order = await Order.findById(orderId);

  if (!order) {
    throw new Error("Order not found");
  }



  if (order.status === "delivered") {
    throw new Error("Order already delivered");
  }

  if(order.status === "cancelled") {
    throw new Error("Order already cancelled");
  }
  
   if (status === "cancelled") {
      
      const result = await cancelOrderService(orderId);
     
    }

  order.status = status;

   if (order.paymentDetails.method === "cod" && status === "delivered") {
    order.paymentStatus = "paid";
  }

  if (status === "delivered") {
    order.deliveredAt = new Date();
  }

  await order.save();

  return {
    success: true,
    message: "Order status updated successfully",
    data: order
  };
};


// services/orderService.js

export const getUserOrdersService = async (userId) => {
  const orders = await Order.find({ user: userId })
    .populate("items.product", "name image price")
    .sort({ createdAt: -1 });

  const ordersWithImages = orders.map(order => {
    const updatedItems = order.items.map(item => {
      let imageUrl = item.image; 
      
      return {
        ...item._doc,
        image: Array.isArray(imageUrl) ? imageUrl[0] : imageUrl
      };
    });
    return { ...order._doc, items: updatedItems };
  });

  return { success: true, data: ordersWithImages };
};

//order detail 
export const getOrderDetailsService = async (orderId) => {
  const order = await Order.findById(orderId).populate("items.product", "name image price");
  return { success: true, data: order };
  
}


//COD order cancel 
export const cancelOrderService = async (orderId) => {
  const order = await Order.findById(orderId);
  if (!order) throw new Error("Order not found");

  if (order.status !== "pending") {
    throw new Error("Order cannot be cancelled");
  }

  // restore stock
  for (const item of order.items) {
    const product = await Product.findById(item.product);

    if (product) {
      product.stock = product.stock + item.quantity;

      // product active again
      if (product.stock > 0) {
        product.isActive = true;
      }

      await product.save();
    }
  }

  order.status = "cancelled";
  await order.save();

  return { success: true, data: order };
};


 