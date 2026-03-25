import { Product } from "../Models/product.js"


export const createdProductService = async ({name, price, category, image, description, stock,createdBy,isActive, isFeatured}) => {
  
   const newProduct = new Product({name,price,category,image,description,stock,createdBy,isActive,isFeatured})
   await newProduct.save()

   return{success:true, message:"Product created successfully", data:newProduct}
    
}




export const getProductsService = async ({
  search,
  category,
  minPrice,
  maxPrice,
  isFeatured,
  isAdmin,
}) => {
  try {
    let filter = {};

    if (isAdmin !== true && isAdmin !== "true") {
      filter.isDeleted = false;
      filter.isActive = true;
    }

    // 🔍 Search
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // Category exact match
    if (category && category !== "") {
      filter.category = category; // NO regex
    }

    // Price filter
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    //  Featured
    if (isFeatured === "true") {
      filter.isFeatured = true;
    }

    const products = await Product.find(filter);

    return {
      success: true,
      message: "Products fetched successfully",
      data: products,
    };
  } catch (error) {
    console.log("Service error:", error.message);
    return {
      success: false,
      message: error.message,
      data: [],
    };
  }
};
//product details 
export const getSingleProductService = async (id) => {
  const product = await Product.findById(id);

  if (!product) {
    return { success: false, message: "Product not found" };
  }

  return { success: true, data: product };
};



export const updateProductService = async ({ id, name, price, category, image, description, stock, isActive, isFeatured }) => {
  const product = await Product.findById(id);

  if (!product) {
    return { success: false, message: "Product not found" };
  }

  product.name = name || product.name;
  product.price = price || product.price;
  product.category = category || product.category;
  product.description = description || product.description;
  product.stock = stock || product.stock;
  product.isActive = isActive !== undefined ? isActive : product.isActive;
  product.isFeatured = isFeatured !== undefined ? isFeatured : product.isFeatured;

  if (image) {
    product.image = image;
  }

  await product.save();

  return { success: true, message: "Product updated successfully", data: product };
};





export const deleteProductService = async (id) => {

    const product = await Product.findById(id)
     
    if(!product){
        return{success:false, message:"Product not found"}
    }

    product.isDeleted = true;
  product.isActive = false;

    await product.save()

    return{success:true, message:"Product Archived successfully"}

}

export const restoreProductService = async (id) => {
  const product = await Product.findById(id);
  if (!product) return { success: false, message: "Product not found" };

  if (!product.isDeleted) {
      return { success: false, message: "Product is already active" };
    }

  product.isDeleted = false;
  product.isActive = true; 
  await product.save();

  return { success: true, message: "Product restored successfully" };
};