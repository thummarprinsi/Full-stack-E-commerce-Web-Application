import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const cartSchema = new mongoose.Schema({
    productId:{type:mongoose.Schema.Types.ObjectId, ref:"products", required:true},
    quantity:{type:Number, required:true, min:1, default:1}
})

const signinSchema = new mongoose.Schema({
    name:{type:String, required:true, trim:true},
    email:{type:String, required:true, unique:true,lowercase:true},
    password:{type:String, required:true},
    role:{type:String, default:"user"},
   status:{type:String, enum:["active","inactive"], default:"active"},
   phone: { type: String },
    address: { type: String},
    gender: { type: String },
    language: { type: String },
    occupation: { type: String},
    avatar: { type: String },
    isVerified: { type: Boolean, default: false },
    otp: { type: String },
    otpExpiry: { type: Date },

    

    cart:{
        type:[cartSchema],
        default:[]
    }
}, { timestamps: true })


export const Signin =mongoose.model("signin",signinSchema)