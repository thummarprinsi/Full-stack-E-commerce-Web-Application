import mongoose from "mongoose";

export const orderSchema = new mongoose.Schema({
   user:{type:mongoose.Schema.Types.ObjectId, ref:"signin", required:true},
   userInfo:{name:String, email:String},
   contact:{
    phone:{type:String, required:true},
    address:{type:String, required:true},
    
    
   },
   items:[
    {
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"products",
            required:true
        },
        name:String,
        image:[String],
        price:Number,
        quantity:Number
    }
   ],

   totalAmount:{type:Number, required:true},
   status:{
        type:String,
        enum: ["pending","confirmed", "shipped", "delivered", "cancelled"],
        default: "pending",
    },

    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed"],
        default: "pending",
      },
      


    paymentDetails: {
        razorpayOrderId: String,
        razorpayPaymentId: String,
        razorpaySignature: String,
        method: String,
    }
    },
{timestamps:true}
)

export const Order = mongoose.model("order",orderSchema)

