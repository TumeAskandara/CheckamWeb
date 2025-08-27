import React from "react";
import "../styles/FeaturedLocations.css";

const locations = [
  {
    name: "Local Cafe",
    description: "Specialty Coffees",
    status: "Open Now",
    icon: "📍", // Placeholder emoji, replace with an image if needed
  },
  {
    name: "Fine Dining Restaurant",
    description: "Exquisite Cuisine",
    status: "Open Now",
    icon: "🍽️",
  },
];

const FeaturedLocations = () => {
  return (
    <div className="featured-container">
      {/* Featured Locations Section */}
      <div className="section">
        <h2>Featured Locations</h2>
        <div className="locations">
          {locations.map((loc, index) => (
            <div key={index} className="location-card">
              <div className="icon">{loc.icon}</div>
              <h3>{loc.name}</h3>
              <p className="desc">{loc.description}</p>
              <p className="status">{loc.status}</p>
            </div>
          ))}
        </div>
      </div>


    </div>
  );
};

export default FeaturedLocations;

