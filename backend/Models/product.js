import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name:{type:String, required:true, trim:true},
    price:{type:Number, required:true,min:0},
    category:{type:String, required:true, trim:true, enum: ["Women", "Men", "Kids", "Accessories", "Electronics", "Footwear"]},
    image: { type: [String], required: true },
    description: { type: String, required: true, trim: true },
    stock:{type:Number,default:0,min:0},
    isActive:{type:Boolean,default:true},
  
    isFeatured: { type: Boolean, default: false },
    createdBy: {type: mongoose.Schema.Types.ObjectId,ref: "signin",},
    averageRating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
      isDeleted: { type: Boolean, default: false },

    
}, { timestamps: true });

export const Product = mongoose.models.Product ||mongoose.model("products",productSchema)