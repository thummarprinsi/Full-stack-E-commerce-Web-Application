import { Signin } from "../Models/signin.js";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { sendEmail } from "../utils/sendEmail.js";


export const SigninService = async ({ name, email, password,role }) => {
  const user = await Signin.findOne({ email });

  if (user) {
    return { success: false, message: "user already exist" };
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // OTP expires in 10 minutes

  const hashpassword = await bcrypt.hash(password, 10);

  const newUser = new Signin({ name, email,role, password: hashpassword, otp, otpExpiry ,isVerified: false});
  await newUser.save();
  try{
    await sendEmail(email, otp,"signup");
    return { success: true, message: "Signup successful, please verify your email" };
  } catch (error) {
    
    return { success: false, message: "Error sending email" };
  }
}

export const verifyOtpService = async ({ email, otp }) => {
  let account = await Signin.findOne({ email });
  

  if (!account) {
    return { success: false, message: "Account not found" };   
  }

  
  if (account.otp !== otp || account.otpExpiry < Date.now()) {
    return { success: false, message: "Invalid or expired OTP" };
  }

 
  account.isVerified = true;
  account.otp = undefined;
  account.otpExpiry = undefined;
  await account.save();

 

  return {
    success: true,
    message: "OTP Verified Successfully",
    role: account.role,
    user: { id: account._id, email: account.email, role: account.role }
  };
  }



export const LoginService = async ({ email, password}) => {
  let account = await Signin.findOne({ email })
  
  if (!account) {
    return { success: false, message: "Account not found" };
  }

  const isPasswordMatch = await bcrypt.compare(password, account.password);
  if (!isPasswordMatch) {
    return { success: false, message: "Incorrect password" };
  }
 
  if(account.status === "inactive") {
    return { success: false, message: "User has been blocked, please contact admin" };
  }
  if(account.isVerified === false) {
    return { success: false, message: "Email not verified, please verify your email" };
  }

  const token = jwt.sign({ id: account._id, role :account.role }, process.env.JWT_SECRET, { expiresIn: "1d" });
  return {
    success: true,
    message:account.role === "admin" ? "Signin login successful" : "User login successful",
    role: account.role,
    token,
    user: {
      id: account._id,
      name: account.name ||"Administrator",
      email: account.email,
      role: account.role
    },
   };

};


//get profile 
export const getProfileService = async (id) => {
  const user = await Signin.findById(id);
  if (!user) {
    return { success: false, message: "User not found" };
  }
  return { success: true, data: user };
};

//update profile 
export const updateProfileService = async (id, data) => {
  const user = await Signin.findById(id).select("-password -otp -otpExpiry");
  if (!user) return { success: false, message: "User not found" };

  // Safely update only allowed fields
  const allowedFields = ["name", "phone", "address", "gender", "language", "occupation", "avatar"];
  allowedFields.forEach(field => {
    if (data[field] !== undefined) user[field] = data[field];
  });

  await user.save();
  return { success: true, data: user };
};


//forget password
export const forgetPasswordService = async (email) => {
  const user = await Signin.findOne({ email });
  if (!user) {
    return { success: false, message: "User not found" };
  }
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // OTP expires in 10 minutes
   user.otp = otp;
  user.otpExpiry = otpExpiry;

  await user.save();
 try{
  await sendEmail(email, otp,"forgot");
  return { success: true, message: "Reset OTP sent to your Email" };
 } catch (error) {
  return { success: false, message: "Error sending email" };
 }
};


//Reset password
export const resetPasswordService = async ({ email, otp, newPassword }) => {
  const user = await Signin.findOne({ email });
  if (!user) {
    return { success: false, message: "User not found" };
  }

 if(user.otp !== otp || user.otpExpiry < Date.now()){
  return { success: false, message: "Invalid or expired OTP" };
 }

 const hashpassword = await bcrypt.hash(newPassword, 10);
 user.password = hashpassword;
 user.otp = null;
 user.otpExpiry = null;
 await user.save();
 return { success: true, message: "Password reset successful" };
}

//change password
export const changePasswordService = async (id, { oldPassword, newPassword }) => {
  const user = await Signin.findById(id);
  if (!user) {
    return { success: false, message: "User not found" };
  }
  if(user.status === "inactive") {
    return { success: false, message: "User has been blocked, please contact admin" };
  }

  const isPasswordMatch = await bcrypt.compare(oldPassword, user.password);
  if (!isPasswordMatch) {
    return { success: false, message: "Incorrect Old Password" };
  }
if(oldPassword === newPassword){
  return { success: false, message: "New password cannot be the same as old password" };
}
  const hashpassword = await bcrypt.hash(newPassword, 10);
  user.password = hashpassword;
  await user.save();
  return { success: true, message: "Password changed successfully" };
};

//update profile avatar 
export const updateAvatarService = async (id, avatarUrl) => {
  const user = await Signin.findById(id);
  if (!user) {
    return { success: false, message: "User not found" };
  }
  user.avatar = avatarUrl;
  await user.save();
  return { success: true, message: "Avatar updated successfully", data: user };
};