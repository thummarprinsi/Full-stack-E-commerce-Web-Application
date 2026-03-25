import {  blockUserService, getAllUsersService, unblockUserService } from "../services/usersService.js";


export const getUserController = async (req, res) => {
    try {
        const result = await getAllUsersService();
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const blockUserController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await blockUserService(id);
    res.status(200).json(result );
  } catch (error) {
    
    res.status(500).json({ success: false, message: error.message });
  }
};


export const unblockUserController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await unblockUserService(id);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



