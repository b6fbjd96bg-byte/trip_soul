import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ReviewCard from "../../components/cards/ReviewCard";
import { getReviewsByUser } from "../../utils/reviewStorage";

const MyReviews = () => {
  const [reviews, setReviews] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      navigate("/");
      return;
    }

    // 🔑 fetch only logged-in user's reviews
    const userReviews = getReviewsByUser(user.email);
    setReviews(userReviews);
  }, [navigate]);

  return (
    <div className="min-h-screen max-w-6xl mx-auto py-20 px-5 bg-[#f8f9fa]">
      <h2 className="text-3xl font-bold mb-10 text-center text-[#1a1a1a]">My Reviews</h2>

      {reviews.length === 0 ? (
        <p className="text-center text-gray-500 text-lg py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
          You haven’t posted any reviews yet.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-8 md:grid-cols-1">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReviews;
