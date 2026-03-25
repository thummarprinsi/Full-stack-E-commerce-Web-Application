import jwt from "jsonwebtoken";
import { Signin } from "../Models/signin.js";


export const protect = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Please Login" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await Signin.findById(decoded.id).select("-password");

    if (!user) return res.status(401).json({ message: "User no longer exists" });

    req.user = { 
      id: user._id, 
      role: user.role, 
      name: user.name, 
      email: user.email 
    };
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid Token" });
  }
};
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, message: "Access Denied" });
    }
    next();
  };
};