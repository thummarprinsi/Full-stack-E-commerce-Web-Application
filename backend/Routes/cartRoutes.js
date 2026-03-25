import express from "express";


import { addToCartController, clearCartController, getCartController, removeCartController, updateCartController } from "../Controllers/cartController.js";
import { protect } from "../Middleware/authMiddleware.js";



const cartrouter = express.Router();


cartrouter.post("/cart", protect,addToCartController);
cartrouter.get("/cart", protect,getCartController);
cartrouter.put("/cart", protect,updateCartController);
cartrouter.delete("/cart/:id", protect,removeCartController);
cartrouter.delete("/cart", protect,clearCartController);


export default cartrouter;