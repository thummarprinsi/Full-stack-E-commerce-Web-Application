import { Signin } from "../Models/signin.js"



export const getAllUsersService = async () => {
    const users = await Signin.find().select("-password").sort({createdAt:-1})
    return{success:true, data:users}
}



export const blockUserService = async (userId) => {
  const user = await Signin.findById(userId);

  if (!user) {
    return { success: false, message: "User not found" };
  }

if(user.role === "admin"){
    return { success: false, message: "Cannot block an admin user" };
}
  
  user.status = "inactive";
  await user.save();

  return { success: true, message: "User has been blocked", data: user };
};


export const unblockUserService = async (userId) => {
  const user = await Signin.findById(userId);

  if (!user) return { success: false, message: "User not found" };

  user.status = "active";
  await user.save();

  return { success: true, message: "User has been unblocked", data: user };
};


 