
import './ReviewList.css';

const ReviewList = ({reviews}) => {
  return (
    <div className="review-list">
      <h2>Reviews:</h2>
      {
        reviews?.map((review, idx) => (
          <div className="review-card" key={idx}>
            <p>{review?.comment}</p>
            <p className="review-rating">Rating: {review?.rating}</p>
            <p className="review-author">By: {review?.reviewerName}</p>
            <p className="review-date">{new Date(review?.date).toLocaleDateString()}</p>
          </div>
        ))
      }
    </div>
  )
}

export default ReviewList