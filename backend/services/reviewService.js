import { Review } from "../Models/review.js";
import { Product } from "../Models/product.js";

// add new review (only once per user per product)
export const addReviewService = async (userId, productId, rating, comment) => {
  // check if review already exists
  const existingReview = await Review.findOne({ userId, productId });

  if (existingReview) {
    throw new Error("You have already reviewed this product");
  }

  const review = await Review.create({
    userId,
    productId,
    rating,
    comment,
  });

  await updateProductRating(productId);

  return review;
};




// get all reviews of user
export const getAllReviewsService = async () => {
  return await Review.find()
    .populate("userId", "email")
    .populate("productId");
};

// get all reviews of product
export const getReviewsByProductService = async (productId) => {
  return await Review.find({ productId , isActive: true }).populate("userId", "email");
};

// delete review by admin
export const deleteReviewService = async (reviewId) => {
  const review = await Review.findById(reviewId);

  if (!review) {
    throw new Error("Review not found");
  }

  // soft delete
  review.isActive = false;
  await review.save();

  // update product rating ignoring inactive reviews
  await updateProductRating(review.productId);

  return review;
};

// recalculate average rating
export const updateProductRating = async (productId) => {
  const reviews = await Review.find({ productId , isActive: true });

  if (reviews.length === 0) {
    await Product.findByIdAndUpdate(productId, {
      averageRating: 0,
      totalReviews: 0,
    });
    return;
  }

  const total = reviews.reduce((sum, r) => sum + r.rating, 0);
  const average = total / reviews.length;

  await Product.findByIdAndUpdate(productId, {
    averageRating: average.toFixed(1),
    totalReviews: reviews.length,
  });
};

//update review 
export const updateReviewService = async (userId, productId, rating, comment) => {
  const review = await Review.findOne({ userId, productId });

  if (!review) {
    throw new Error("Review not found");
  }

  review.rating = rating;
  review.comment = comment;

  await review.save();

  await updateProductRating(productId);

  return review;
};


export const getMyReviewService = async (userId, productId) => {
  return await Review.findOne({ userId, productId });
}