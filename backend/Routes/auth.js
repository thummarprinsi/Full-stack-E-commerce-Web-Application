
   
import express from "express";
import {  changePasswordController, forgetPasswordController, getProfileController, login, logout, resetPasswordController, signin, updateAvatarController, updateProfileController, verifyOtp } from "../Controllers/authContoller.js";

import { loginLimiter } from "../Middleware/loginLimiter.js";
import { protect } from "../Middleware/authMiddleware.js";
import { upload } from "../Middleware/cloudinaryMiddleware.js";
const router = express.Router();


router.post("/signin", signin);
router.post("/verify-otp", verifyOtp);
router.post("/login",loginLimiter,login);
router.post("/logout",logout);

router.get("/get-profile",protect,getProfileController)
router.put("/update-profile",protect,updateProfileController)
router.put("/update-avatar",protect,upload.single("avatar"),updateAvatarController)

router.get("/me",protect,(req,res)=>{
  res.status(200).json({
    success:true,
    user:req.user
  })
})



router.post("/forget-password",forgetPasswordController)
router.post("/reset-password",resetPasswordController)
router.post("/change-password",protect,changePasswordController)

  
 export default router;