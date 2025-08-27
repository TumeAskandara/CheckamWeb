import React from "react";
import RestaurantCard from "./RestaurantCard";
import restaurant1 from "../assets/images/restaurants/restaurant1.png";
import "../styles/RestaurantList.css";

const restaurants = [
  {
    id: 1,
    name: "Dee’s Burger",
    category: "African, European, Fast Food",
    rating: 4.8,
    reviews: 76,
    description: "Such a lovely place. My friends and I had the most pleasant time here",
    image: restaurant1,
  },
  // Add more restaurant objects...
];

const RestaurantList = ({ sortBy }) => {
  const sortedRestaurants = [...restaurants].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "popularity") return b.reviews - a.reviews;
    return 0;
  });

  return (
    <div className="restaurant-list">
      {sortedRestaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} {...restaurant} />
      ))}
    </div>
  );
};

export default RestaurantList;
