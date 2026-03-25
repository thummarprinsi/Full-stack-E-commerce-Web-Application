import { Order } from "../Models/order.js";
import { Signin } from "../Models/signin.js";
import { cancelOrderService, checkoutOrderService, createRazorpayOrderService, getAllOrdersService,    getOrderDetailsService,  getUserOrdersService,   updateOrderStatusService } from "../services/orderService.js";
import crypto from "crypto";



export const checkoutOrderController = async (req, res) => {
  try {
    const { phone, address } = req.body;

    const result = await checkoutOrderService(req.user.id, {
      phone,
      address,
    });

    res.status(200).json(result);
  } catch (error) {
    console.log("Checkout Order Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};



export const createRazorpayOrder = async (req, res) => {
  try {
    const { amount } = req.body;
    const order = await createRazorpayOrderService(amount);
    res.status(200).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      phone,
      address,
      totalAmount,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Invalid signature" });
    }

    const user = await Signin.findById(req.user.id).populate("cart.productId");
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const orderItems = user.cart.map(item => ({
      product: item.productId._id,
      name: item.productId.name,
      image: item.productId.image,
      price: item.productId.price,
      quantity: item.quantity,
    }));

    const order = await Order.create({
      user: user._id,
      userInfo: { name: user.name, email: user.email },
      contact: { phone, address },
      items: orderItems,
      totalAmount,
      status: "confirmed",
      paymentStatus: "paid",
      paymentDetails: {
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        method: "online",
      },
    });

     if (phone) user.phone = phone;
    if (address) user.address = address;
    user.cart = [];
    await user.save();

    res.json({ success: true, message: "Payment verified", data: order });

  } catch (error) {
    console.log("VERIFY PAYMENT ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getAllOrdersController = async (req, res) => {
    try {
        const result = await getAllOrdersService();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }

}

export const updateOrderStatusController = async (req, res) => {
    try {
        const { status } = req.body;

        if(!status){
            return res.status(400).json({success:false,message:"Status is required"});
        }

        const result = await updateOrderStatusService(req.params.id, status);
        res.status(200).json(result);

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

export const getUserOrdersController = async (req, res) => {
    try {
        const result = await getUserOrdersService(req.user.id);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}


export const getSingleOrderController = async (req, res) => {
    try {
        const result = await getOrderDetailsService(req.params.id);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

export const cancelOrderController = async (req, res) => {
    try{
        const result = await cancelOrderService(req.params.id);
        res.status(200).json(result);
    }catch(error){
        res.status(500).json({ success: false, message: error.message });
    }
}