
import { uploadToCloudinary } from "../Middleware/cloudinaryMiddleware.js";
import { changePasswordService, forgetPasswordService, getProfileService, LoginService, resetPasswordService, SigninService, updateAvatarService, updateProfileService, verifyOtpService } from "../services/authService.js";



export const signin = async (req, res) => {
    try{
        const result = await SigninService(req.body);
        if(!result.success){
            return res.status(400).json(result);
        }
        res.status(200).json(result);
    }catch(error){
        res.status(500).json({ success: false, message: error.message });
    }
}


export const verifyOtp = async (req, res) => {
  try{
   
    const result = await verifyOtpService(req.body);
    if(!result.success){
        return res.status(400).json(result);
    }
    res.status(200).json(result);
  }
  catch(error){
    res.status(500).json({ success: false, message: error.message });
  }
}

export const login = async (req, res) => {
  try {
   
    const result = await LoginService(req.body);

    if (!result.success) {
      return res.status(400).json({ message: result.message });
    }

    
    res.cookie("token", result.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 24 * 60 * 60 * 1000,
    });


    res.status(200).json({
      success: true,
      message: result.message,
      user: result.user,
      token: result.token,
      role: result.role
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax", 
  });

  res.status(200).json({
    success: true,
    message: "Logged out successfully"
  });
};


//get profile 
export const getProfileController = async (req, res) => {
  try {
    const result = await getProfileService(req.user.id);
    if (!result.success) {
      return res.status(404).json(result);
    }
    res.status(200).json({ success: true, user: result.data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//update profile 
export const updateProfileController = async (req, res) => {
  try {
    const result = await updateProfileService(req.user.id, req.body);

    if (!result.success) return res.status(404).json(result);

    res.status(200).json({ success: true, message: "Profile updated", user: result.data });
  } catch (error) {
    
    res.status(500).json({ success: false, message: error.message });
  }
};

//forget password
export const forgetPasswordController = async (req, res) => {
  try {
    const result = await forgetPasswordService(req.body.email);
    if (!result.success) return res.status(404).json(result);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//reset password
export const resetPasswordController = async (req, res) => {

  try {
   
    const result = await resetPasswordService(req.body);
    if (!result.success) return res.status(400).json(result);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


//change password (while logged in)
export const changePasswordController = async (req, res) => {
  try {
    
    const result = await changePasswordService(req.user.id, req.body);
    
    if (!result.success) return res.status(404).json(result);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


//update profile avtar
export const updateAvatarController = async (req,res)=>{

 try{

  if(!req.file){
   return res.status(400).json({success:false,message:"No image uploaded"})
  }

  const uploadResult = await uploadToCloudinary(req.file.buffer)

  const result = await updateAvatarService(
   req.user.id,
   uploadResult.secure_url
  )

  res.json(result)

 }catch(error){

  res.status(500).json({
   success:false,
   message:"Avatar upload failed"
  })

 }

}