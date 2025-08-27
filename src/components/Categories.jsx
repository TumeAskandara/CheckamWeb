
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Categories.css";

const initialCategories = [
  "Plumbers", "Electricians", "Mechanics", "Carpenters",
  "Painters",
  "House Cleaners", "Construction Workers",
  "Repair Technicians"
  
];

const moreCategories = [
  "Fitness Centers", "Electronics", "Clothing Stores", "Furniture", "Bookstores",
  "Grocery Stores", "Pet Services", "Toy Shops", "Jewelry", "Bakeries",
  "Cafes", "Law Firms", "Medical Services", "Dentists", "Eye Clinics",
  "Barbershops", "Hardware Stores", "Event Planners", "Photography", "Car Rentals",
  "Auto Repair", "Bike Shops", "Florists", "Supermarkets", "Tailoring",
  "Real Estate", "Travel Agencies", "Accounting Services", "IT Services", "Marketing Agencies",
  "Consulting Firms", "Gyms", "Yoga Studios", "Dance Studios", "Music Schools",
  "Tattoo Shops", "Shoe Stores", "Sports Equipment", "Car Wash", "Courier Services", "Construction"
];

// Icons mapped to categories (first few examples)
const categoryIcons = {
  "Plumbers": "🔧",
  "Electricians": "💡",
  "Mechanics": "🚗",
  "Carpenters": "🪵",
  "Painters": "🎨",
  "Construction Workers": "🏗️",
  "Repair Technicians": "🔨"
};

const popularItems = [
  { 
    name: "Fru Bryan", 
    rating: 4.5, 
    image: "/images/Fru Bryan.jpg",
    reviews: 128,
    // price: "CFA"
  },
  { 
    name: "Engineer Masgwegho", 
    rating: 3.8, 
    image: "/images/Engineer Masgwegho.jpg",
    reviews: 86,
    // price: "CFA"
  },
  { 
    name: "Souop Marvin", 
    rating: 4.2, 
    image: "/images/Souop Marvin.jpg",
    reviews: 112,
    // price: "CFA"
  }
];

const Categories = () => {
  const navigate = useNavigate();
  const [displayedCategories, setDisplayedCategories] = useState(initialCategories);
  const [showMore, setShowMore] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCategories, setFilteredCategories] = useState(initialCategories);
  const [activeCategory, setActiveCategory] = useState(null);
  const [searchPlaceholder, setSearchPlaceholder] = useState("Search categories...");
  
  // Dynamic search placeholder
  useEffect(() => {
    const suggestedCategories = [
      "Plumbers", "Electricians", "Mechanics", 
      "Carpenters", "Painters", "Gardeners"
    ];

    let currentIndex = 0;
    const intervalId = setInterval(() => {
      setSearchPlaceholder(`Find a ${suggestedCategories[currentIndex]}...`);
      currentIndex = (currentIndex + 1) % suggestedCategories.length;
    }, 2000);

    return () => clearInterval(intervalId);
  }, []);
  
  // Get icon for a category
  const getIcon = (category) => {
    return categoryIcons[category] || "📋";
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    // Add animation effect before navigation
    setTimeout(() => {
      navigate(`/BusinessCategoryList?category=${encodeURIComponent(category)}`);
    }, 300);
  };

  const handleShowMore = () => {
    const allCategories = [...initialCategories, ...moreCategories];
    setDisplayedCategories(allCategories);
    setFilteredCategories(allCategories);
    setShowMore(true);
  };

  // Filter categories based on search term
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredCategories(displayedCategories);
    } else {
      const filtered = displayedCategories.filter(category => 
        category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCategories(filtered);
    }
  }, [searchTerm, displayedCategories]);

  // Generate star rating display
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
    
    return (
      <div className="star-rating">
        {[...Array(fullStars)].map((_, i) => <span key={`full-${i}`} className="star full">★</span>)}
        {halfStar && <span className="star half">★</span>}
        {[...Array(emptyStars)].map((_, i) => <span key={`empty-${i}`} className="star empty">☆</span>)}
        <span className="rating-number">({rating})</span>
      </div>
    );
  };

  return (
    <div className="categories-container">
      {/* Featured Banner */}
      <div className="featured-banner">
        <div className="banner-content">
          {/* <h1>Discover Amazing Local Businesses</h1> */}
          <h1>Find a tradesperson ready to help you</h1>
          <p>Get you job done right now with us....</p>
          <div className="search-container">
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>
        <div className="banner-overlay"></div>
        <img src="/featured.jpg" alt="Featured" className="banner-image" />
      </div>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-header">
          <h2>Browse Categories</h2>
          <p>Find what you're looking for by category</p>
        </div>
        
        <div className="category-grid">
          {filteredCategories.map((category, index) => (
            <button
              key={index}
              className={`category-card ${activeCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryClick(category)}
            >
              <span className="category-icon">{getIcon(category)}</span>
              <span className="category-name">{category}</span>
            </button>
          ))}
        </div>
        
        {!showMore && (
          <button className="show-more-btn" onClick={handleShowMore}>
            <span>Show More Categories</span>
            <span className="arrow-icon">↓</span>
          </button>
        )}
      </section>

      {/* Popular Items Section */}
      <section className="popular-section">
        <div className="section-header">
          <h2>Popular Right Now</h2>
          <p>Check out our trending products and services</p>
        </div>

        <div className="popular-grid">
          {popularItems.map((item, index) => (
            <div key={index} className="popular-card">
              <div className="card-image-container">
                <img src={item.image} alt={item.name} className="card-image" />
                <span className="price-tag">{item.price}</span>
              </div>
              <div className="card-content">
                <h3>{item.name}</h3>
                {renderStars(item.rating)}
                <p className="reviews-count">{item.reviews} reviews</p>
                <button className="view-details-btn">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Categories;