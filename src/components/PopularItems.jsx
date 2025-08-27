import React from "react";
import "../styles/PopularItems.css";

const items = [
  { name: "Fries", rating: 4.5, image: "fries.jpg" },
  { name: "Smoothie", rating: 3.8, image: "smoothie.jpg" },
  { name: "Burger", rating: 4.2, image: "burger.jpg" }
];

const PopularItems = () => {
  return (
    <section className="popular-items">
      <h2>Popular Items</h2>
      <div className="items-list">
        {items.map((item, index) => (
          <div key={index} className="item-card">
            <img src={`/images/${item.image}`} alt={item.name} />
            <p>{item.name}</p>
            <p>⭐ {item.rating} Stars</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularItems;
