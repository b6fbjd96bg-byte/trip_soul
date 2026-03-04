const ReviewCard = ({ review }) => {
  const {
    userName,
    rating = 0,
    title,
    comment,
    images = [],
  } = review || {};

  return (
    <div className="review-card">
      {/* HEADER */}
      <div className="review-header">
        <div className="avatar">
          {userName ? userName.charAt(0).toUpperCase() : "U"}
        </div>

        <div className="review-user">
          <h4>{userName || "Anonymous"}</h4>
          <span className="review-stars">
            {"⭐".repeat(rating)}
          </span>
        </div>
      </div>

      {/* CONTENT */}
      {title && <h5 className="review-title">{title}</h5>}
      <p className="review-comment">{comment}</p>

      {/* IMAGES */}
      {Array.isArray(images) && images.length > 0 && (
        <div className="review-images">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="review"
              loading="lazy"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReviewCard;
