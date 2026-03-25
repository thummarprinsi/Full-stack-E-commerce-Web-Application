import express from "express";
import {
  addReviewController,
  getReviewsByProductController,
  deleteReviewController,
  getAllReviewsController,
  updateReviewController,
  getMyReviewController,
} from "../Controllers/reviewController.js";
import { protect, restrictTo } from "../Middleware/authMiddleware.js";



const reviewRouter = express.Router();

// USER - add review (only once)
reviewRouter.post("/reviews/:productId", protect, addReviewController);

//USER -update review (only once)
reviewRouter.put("/reviews/:productId", protect, updateReviewController);

// PUBLIC - get all reviews of user
reviewRouter.get("/reviews/product", protect, restrictTo("admin"), getAllReviewsController);

// PUBLIC - get all reviews of product
reviewRouter.get("/reviews/:productId", getReviewsByProductController);

// ADMIN - delete fake review
reviewRouter.delete("/reviews/:reviewId",protect,restrictTo("admin"),deleteReviewController);


reviewRouter.get("/reviews/my/:productId", protect, getMyReviewController);

export default reviewRouter;
