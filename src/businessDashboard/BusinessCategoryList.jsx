
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Services from "../services/service";
import "./BusinessCategoryList.css";

const BusinessCategoryList = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const selectedCategory = searchParams.get("category") || "";

  const [businesses, setBusinesses] = useState([]);
  const [searchLocation, setSearchLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  // Load recent searches from localStorage on component mount
  useEffect(() => {
    const savedSearches = localStorage.getItem("recentSearches");
    if (savedSearches) {
      setRecentSearches(JSON.parse(savedSearches));
    }
  }, []);

  // Save a search to recent searches
  const saveSearch = (location) => {
    const newSearches = [
      { category: selectedCategory, location },
      ...recentSearches.filter(s => !(s.category === selectedCategory && s.location === location))
    ].slice(0, 5);
    
    setRecentSearches(newSearches);
    localStorage.setItem("recentSearches", JSON.stringify(newSearches));
  };

  const fetchBusinesses = async () => {
    if (!selectedCategory.trim() || !searchLocation.trim()) {
      setError("Please enter a location to search.");
      return;
    }
  
    setLoading(true);
    setError("");
    setSelectedBusiness(null); // Reset selected business when performing a new search
  
    try {
      // Log the data being sent to the backend
      console.log("Sending data to backend:", {
        category: selectedCategory,
        location: searchLocation
      });
  
      const apiUrl = `/api/business/getBusinessByCategoryAndLocation?categories=${encodeURIComponent(
        selectedCategory
      )}&location=${encodeURIComponent(searchLocation)}`;
  
      const response = await Services("AP", apiUrl, "GET");
  
      if (response.status === 200) {
        const businessData = response.body?.data || [];
        setBusinesses(businessData);
        saveSearch(searchLocation);
  
        if (businessData.length === 0) {
          setError(`No businesses found in "${selectedCategory}" category at "${searchLocation}".`);
        }
      } else {
        setError(`Failed to fetch businesses: ${response.body?.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error fetching businesses:", error);
      setError("An error occurred while fetching businesses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRecentSearchClick = (savedLocation) => {
    setSearchLocation(savedLocation);
    // Automatically search when clicking a recent search
    setTimeout(() => {
      fetchBusinesses();
    }, 100);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchBusinesses();
    }
  };

  const handleBusinessClick = (business) => {
    // Toggle selected business: if clicking the same business, close it
    if (selectedBusiness && selectedBusiness._id === business._id) {
      setSelectedBusiness(null);
    } else {
      setSelectedBusiness(business);
    }
  };

  const handleBackToList = () => {
    setSelectedBusiness(null);
  };

  return (
    <div className="business-finder-container">
      <div className="search-header">
        <h1>Find Professionals in <span className="highlight">{selectedCategory}</span></h1>
        
        <div className="search-box">
          <div className="input-group">
            <span className="input-icon"> </span>
            <input
              type="text"
              placeholder="Enter your location (e.g.Olembe, Bastos, Odza)"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              onKeyPress={handleKeyPress}
              aria-label="Search location"
            />
            <button 
              className="search-button" 
              onClick={fetchBusinesses}
              disabled={loading}
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
          
          {recentSearches.length > 0 && (
            <div className="recent-searches">
              <span className="recent-label">Recent:</span>
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  className="recent-search-tag"
                  onClick={() => handleRecentSearchClick(search.location)}
                >
                  {search.location}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="notification error">
          <span className="icon">⚠️</span>
          <span>{error}</span>
        </div>
      )}

      <div className="results-container">
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Finding local professionals...</p>
          </div>
        ) : (
          <>
            {businesses.length > 0 && !selectedBusiness && (
              <div className="results-header">
                <h2>Found {businesses.length} {selectedCategory}{businesses.length !== 1 ? 's' : ''} in your area</h2>
                <p className="results-subheader">Click on a business card to view more details</p>
              </div>
            )}
            
            {/* Show selected business details or business grid */}
            {selectedBusiness ? (
              <div className="business-detail-view">
                <button className="back-button" onClick={handleBackToList}>
                  &larr; Back to results
                </button>
                
                <div className="business-detail-header">
                  <h2>{selectedBusiness.name}</h2>
                  <span className="business-category">{selectedCategory}</span>
                </div>
                
                <div className="business-detail-content">
                  <div className="business-gallery">
                    <div className="profile-image-container">
                      {selectedBusiness.profilePhoto ? (
                        <img 
                          src={selectedBusiness.profilePhoto} 
                          alt={`${selectedBusiness.name} profile`} 
                          className="profile-image"
                        />
                      ) : (
                        <div className="placeholder-image large">
                          <span>{selectedBusiness.name?.charAt(0) || "?"}</span>
                        </div>
                      )}
                    </div>
                    
                    {selectedBusiness.images && selectedBusiness.images.length > 0 && (
                      <div className="image-gallery">
                        <h3>Business Gallery</h3>
                        <div className="gallery-grid">
                          {selectedBusiness.images.map((image, index) => (
                            <div key={index} className="gallery-item">
                              <img 
                                src={image} 
                                alt={`${selectedBusiness.name} image ${index + 1}`} 
                                className="gallery-image"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="business-info">
                    <div className="info-section">
                      <h3>Contact Information</h3>
                      
                      {selectedBusiness.address && (
                        <div className="info-item">
                          <span className="icon">🏠</span>
                          <div>
                            <strong>Address:</strong>
                            <p>{selectedBusiness.address}</p>
                          </div>
                        </div>
                      )}
                      
                      {selectedBusiness.location && (
                        <div className="info-item">
                          <span className="icon">📍</span>
                          <div>
                            <strong>Location:</strong>
                            <p>{selectedBusiness.location}</p>
                          </div>
                        </div>
                      )}
                      
                      {selectedBusiness.number && (
                        <div className="info-item">
                          <span className="icon">📞</span>
                          <div>
                            <strong>Phone:</strong>
                            <p>{selectedBusiness.number}</p>
                          </div>
                        </div>
                      )}
                      
                      {selectedBusiness.number && (
                        <a href={`tel:${selectedBusiness.number}`} className="contact-button-large">
                          Call Now
                        </a>
                      )}
                    </div>
                    
                    {selectedBusiness.description && (
                      <div className="info-section">
                        <h3>About</h3>
                        <p className="business-description">{selectedBusiness.description}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="business-grid">
                {businesses.map((business, index) => (
                  <div 
                    key={index} 
                    className="business-card" 
                    onClick={() => handleBusinessClick(business)}
                  >
                    <div className="business-image-container">
                      {business.profilePhoto ? (
                        <img 
                          src={business.profilePhoto} 
                          alt={business.name || "Business"} 
                          className="business-image"
                          loading="lazy"
                        />
                      ) : (
                        <div className="placeholder-image">
                          <span>{business.name?.charAt(0) || "?"}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="business-summary">
                      <h3 className="business-name">{business.name || "Unnamed Business"}</h3>
                      
                      {business.address && (
                        <div className="business-address">
                          <span className="icon">🏠</span>
                          <span>{business.address}</span>
                        </div>
                      )}
                      
                      <div className="view-more">
                        <span>Click to view details</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {businesses.length === 0 && !error && !loading && (
              <div className="empty-state">
                <div className="empty-icon">🔍</div>
                <h3>Ready to find professionals</h3>
                <p>Enter your location above to discover {selectedCategory} services in your area</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BusinessCategoryList;