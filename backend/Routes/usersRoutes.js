import express from "express";
import { blockUserController, getUserController, unblockUserController } from "../Controllers/usersController.js";
import { protect, restrictTo } from "../Middleware/authMiddleware.js";



const usersrouter = express.Router();

usersrouter.get("/users",protect,restrictTo("admin"), getUserController);
usersrouter.patch("/users/block/:id",protect,restrictTo("admin"),blockUserController)
usersrouter.patch("/users/unblock/:id",protect,restrictTo("admin"),unblockUserController)




export default usersrouter