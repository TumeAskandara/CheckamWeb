import React from "react";
import "../styles/RestaurantCard.css";

const RestaurantCard = ({ name, category, rating, reviews, description, image }) => {
  return (
    <div className="restaurant-card">
      <img src={image} alt={name} className="restaurant-image" />
      <div className="restaurant-info">
        <h3>{name}</h3>
        <p>{category}</p>
        <p>⭐ {rating} ({reviews} reviews)</p>
        <p>"{description}"</p>
        <div className="restaurant-buttons">
          <button className="whatsapp-btn">WhatsApp</button>
          <button className="website-btn">Website</button>
        </div>
      </div>
    </div>
  );
};

export default RestaurantCard;
