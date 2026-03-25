import {
  addReviewService,
  getReviewsByProductService,
  deleteReviewService,
  getAllReviewsService,
  updateReviewService,
  getMyReviewService,
} from "../services/reviewService.js";

// USER - add review (only once)
export const addReviewController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    const { rating, comment } = req.body;

    if (!rating || !comment) {
      return res.status(400).json({ message: "Rating and comment are required" });
    }

    const review = await addReviewService(userId, productId, rating, comment);

    res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// ADMIN - get all reviews
export const getAllReviewsController = async (req, res) => {
  try {
    const reviews = await getAllReviewsService();

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET reviews of product
export const getReviewsByProductController = async (req, res) => {
  try {
    const { productId } = req.params;

    const reviews = await getReviewsByProductService(productId);

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADMIN - delete fake review
export const deleteReviewController = async (req, res) => {
  try {
    const { reviewId } = req.params;

    const review = await deleteReviewService(reviewId);

    res.status(200).json({
      message: "Review deleted successfully",
      review,
    });
  } catch (error) {
  
    res.status(400).json({ message: error.message });
  }
};


//update review 
export const updateReviewController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;
    const { rating, comment } = req.body;

    if (!rating || !comment) {
      return res.status(400).json({ message: "Rating and comment are required" });
    }

    const review = await updateReviewService(userId, productId, rating, comment);

    res.status(200).json({
      message: "Review updated successfully",
      review,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}



export const getMyReviewController = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const review = await getMyReviewService(userId, productId);

    res.status(200).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};