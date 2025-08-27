import React, { useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import RestaurantList from "../components/RestaurantList";
import Pagination from "../components/Pagination";
import PopularItems from "../components/PopularItems";
import FeaturedLocations from "../components/FeaturedLocations";
import CustomerReviews from "../components/CustomerReviews";
import Footer from "../components/Footer";
import "../styles/RestaurantsPage.css"; 

const RestaurantsPage = () => {
  const [sortBy, setSortBy] = useState("rating");

  return (
    <div className="restaurants-page">
      <Navbar /> <br />
      <SearchBar />

      {/* Title & Sorting */}
      <div className="restaurant-header">
        <h1>Top 10 Restaurants in Yaounde</h1>
        <div className="sort-options">
          <label>Sort By:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="rating">Rating</option>
            <option value="popularity">Popularity</option>
            <option value="price">Price</option>
          </select>
        </div>
      </div>

      {/* Restaurant Listings */}
      <RestaurantList sortBy={sortBy} />
      <RestaurantList sortBy={sortBy} />
      <RestaurantList sortBy={sortBy} />
      <RestaurantList sortBy={sortBy} />

      {/* Pagination */}
      <Pagination />

      {/* Other Sections */}
      <PopularItems />
      <FeaturedLocations />
      <CustomerReviews />
      <Footer />
    </div>
  );
};

export default RestaurantsPage;
