import express from "express";
import {
  createdProductService,
  deleteProductService,
  getProductsService,
  getSingleProductService,
  restoreProductService,
  updateProductService,
} from "../services/productService.js";
import { uploadToCloudinary } from "../Middleware/cloudinaryMiddleware.js";
const app = express();
app.use(express.json());

// read product
export const getProductController = async (req, res) => {

  
 
  try {
     const { search, category, minPrice, maxPrice , isFeatured} = req.query;

     
     let isAdmin = false;

        if (req.user && req.user.role === "admin") {
            isAdmin = true; 
        }

    const result = await getProductsService({
      search,
      category,
      minPrice,
      maxPrice,
      isFeatured,
      isAdmin
    });
    res.status(200).json(result);
  } catch (error) {
   
    res.status(500).json({ success: false, message: error.message });
  }
};

//product details
export const getSingleProductController = async (req, res) => {
  try {
    const result = await getSingleProductService(req.params.id);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success:false, message:error.message });
  }
};



// create product
export const createProductController = async (req, res) => {
  try {
  
    const imageUrls = [];

    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        imageUrls.push(result.secure_url);
      }
    } else {
      
      return res.status(400).json({ success: false, message: "Please upload at least one image" });
    }

    const result = await createdProductService({
      ...req.body,
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      image: imageUrls, 
      createdBy: req.user._id || req.user.id, 
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// update product
export const updateProductController = async (req, res) => {
  try {
    const { id } = req.params;
    let imageUrls = [];

    
    if (req.body.oldImage) {
      try {
        imageUrls = JSON.parse(req.body.oldImage);
      } catch (e) {
        imageUrls = [req.body.oldImage]; 
      }
    }

    
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        imageUrls.push(result.secure_url);
      }
    }

   
    const result = await updateProductService({
      ...req.body,
      id,
      image: imageUrls,
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};




//delete product
export const deleteProductController = async (req, res) => {
  try {
    const result = await deleteProductService(req.params.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export const restoreProductController = async (req, res) => {
  try {
    const result = await restoreProductService(req.params.id);

    if (!result.success) {
      return res.status(404).json(result);
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};