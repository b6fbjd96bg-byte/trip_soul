// 🔹 Get all reviews
export const getReviews = () => {
  try {
    return JSON.parse(localStorage.getItem("reviews")) || [];
  } catch (error) {
    console.error("Error reading reviews from storage", error);
    return [];
  }
};

// 🔹 Save a new review
export const saveReview = (newReview) => {
  const reviews = getReviews();
  const updatedReviews = [newReview, ...reviews];
  localStorage.setItem("reviews", JSON.stringify(updatedReviews));
};

// 🔹 Get reviews by destination
export const getReviewsByDestination = (destinationId) => {
  return getReviews().filter(
    (review) => review.destinationId === destinationId
  );
};

// 🔹 Get reviews by user
export const getReviewsByUser = (userId) => {
  return getReviews().filter(
    (review) => review.userId === userId
  );
};

// 🔹 Delete a review (optional, future use)
export const deleteReview = (reviewId) => {
  const reviews = getReviews().filter(
    (review) => review.id !== reviewId
  );
  localStorage.setItem("reviews", JSON.stringify(reviews));
};
