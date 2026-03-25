import { addToCartService, clearCartService, getCartService, removeCartService, updateCartService } from "../services/cartService.js"; 

export const addToCartController = async (req, res) => {
   
    try {
        const userId = req.user.id
    const { productId } = req.body;
        const result = await addToCartService(userId, productId);
        if (!result.success) {
            return res.status(400).json(result);
        }

        res.status(200).json({
            success:true,
            result
        });
    } catch (error) {
        
        res.status(500).json({ success: false, message: error.message });
    }
};






export const getCartController = async (req, res) => {
    try {
        const userId = req.user.id;
        const result = await getCartService(userId);
        res.status(200).json({
            success: true,
            result
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};




export const updateCartController = async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity } = req.body;
        const result = await updateCartService(userId, productId, quantity);
        if (!result.success) {
            return res.status(400).json(result);
        }
        res.status(200).json({
            success: true,
            result  
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};




export const removeCartController = async (req, res) => {
    try {
        const userId = req.user.id;
       const productId = req.params.id;
        const result = await removeCartService(userId, productId);
        res.status(200).json({
            success: true,
            
            result  
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};



export const clearCartController = async (req, res) => {
    try {   
        const userId = req.user.id;
        const result = await clearCartService(userId);
        res.status(200).json({
            success: true,
            result  
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


