import express from "express";

import {createProductController, deleteProductController, getProductController, getSingleProductController, restoreProductController, updateProductController} from '../Controllers/productController.js'
import { restrictTo, protect } from "../Middleware/authMiddleware.js";
import { upload } from "../Middleware/cloudinaryMiddleware.js";



const productrouter = express.Router();

productrouter.get("/products", getProductController);
productrouter.get("/products/:id",getSingleProductController);
productrouter.get("/admin/products", protect, restrictTo("admin"), getProductController);
productrouter.post("/products",protect,restrictTo("admin"),upload.array("image",5), createProductController);
productrouter.put("/products/:id",protect,restrictTo("admin"),upload.array("image",5), updateProductController);
productrouter.patch("/products/:id",protect,restrictTo("admin"), deleteProductController);
productrouter.put("/products/restore/:id",protect,restrictTo("admin"), restoreProductController);
export default productrouter