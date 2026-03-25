import express from "express";

import { deleteMessageController, getAllMessagesController, getUserContactController, saveMessageController, updateReplyController } from "../Controllers/contactController.js";
import { protect, restrictTo } from "../Middleware/authMiddleware.js";



const contactrouter = express.Router();


contactrouter.post("/submit",protect,saveMessageController)
contactrouter.get("/my-message",protect,getUserContactController)

contactrouter.get("/admin/all",protect,restrictTo("admin"),getAllMessagesController)
contactrouter.put("/admin/reply/:id",protect,restrictTo("admin"),updateReplyController)
contactrouter.delete("/admin/delete/:id",protect,restrictTo("admin"),deleteMessageController)



export default contactrouter