import { subtle } from "crypto";
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "signin",
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
 subject: {
    type: String,
    required: true,
 },
  message: {
    type: String,
    required: true,
  },
  adminReply: {
    type: String,
    default: "",
  },
  status: {
      type: String,
      enum: ["pending", "replied", "closed"],
      default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });


export const Contact = mongoose.model("contact", contactSchema);
