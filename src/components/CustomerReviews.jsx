import React from "react";
import "../styles/CustomerReviews.css"; 

const reviews = [
  { id: 1, name: "Bimme", text: "The food was amazing! Best dining experience ever!", rating: 5 },
  { id: 2, name: "Lebkuna", text: "Great service and atmosphere!", rating: 4 },
  { id: 3, name: "Kalu", text: "Good food at reasonable prices.", rating: 4 },
  { id: 4, name: "Bih Ble", text: "Friendly staff and quick service.", rating: 5 },
];

const CustomerReviews = () => {
  return (
    <section className="customer-reviews">
      <h2>Customer Reviews</h2>
      <p>See what people are saying</p>
      <div className="reviews-container">
        {reviews.map((review) => (
          <div key={review.id} className="review-card">
            <h3>{review.name}</h3>
            <p>{review.text}</p>
            <div className="rating">⭐ {review.rating} stars</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
