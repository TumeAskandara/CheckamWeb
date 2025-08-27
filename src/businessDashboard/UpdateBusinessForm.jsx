import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Services from '../services/service';
import "./CreateBusinessForm.css";

const UpdateBusinessForm = ({ businessId, onSuccess }) => {
  // Get user data from Redux store
  const { userId, token } = useSelector(state => state.auth);
  
  // For debugging
  console.log("UpdateBusinessForm - Auth State:", { userId, token });
  console.log("UpdateBusinessForm - Business ID:", businessId);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    description: "",
    number: "",
    categories: "",
    location: "",
    images: [],
    userId: userId, // Initialize with userId from Redux
  });

  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);

  const inputRef = useRef(null);

  // Fetch business data when component mounts
  useEffect(() => {
    const fetchBusinessData = async () => {
      if (!businessId || !userId) {
        console.log("Missing required data:", { businessId, userId });
        setFetchLoading(false);
        return;
      }

      try {
        console.log("Fetching business:", businessId);

        // Make sure this endpoint matches your backend structure
        const response = await Services(
          "AP",
          `/api/business/getBusiness/${businessId}`,
          "GET",
          token
        );

        console.log("Business fetch response:", response);

        // Check response structure
        if (response && response.body && response.body.data) {
          const business = response.body.data;

          console.log("Retrieved business:", business);

          // Verify this business belongs to the current user
          if (business.userId !== userId) {
            setMessage("❌ You don't have permission to edit this business.");
            setFetchLoading(false);
            return;
          }

          // Format categories for the select field
          let formattedCategories = "";
          if (Array.isArray(business.categories)) {
            formattedCategories = business.categories[0] || "";
          } else if (typeof business.categories === 'string') {
            formattedCategories = business.categories.split(',')[0]?.trim() || "";
          }
          
          // Set form data
          setFormData({
            name: business.name || "",
            address: business.address || "",
            description: business.description || "",
            number: business.number || "",
            categories: formattedCategories,
            location: business.location || "",
            userId: userId, // Ensure userId is set
            images: []
          });

          // Store existing images
          setExistingImages(business.images || []);
        } else {
          console.error("Unexpected response structure:", response);
          setMessage("❌ Failed to parse business data from server response.");
        }
      } catch (error) {
        console.error("Error fetching business data:", error);
        setMessage(`❌ Failed to load business data: ${error.message}`);
      } finally {
        setFetchLoading(false);
      }
    };

    fetchBusinessData();
  }, [businessId, userId, token]); // Added token as dependency

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      const images = Array.from(files);
      setFormData({ ...formData, images });
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const images = Array.from(files);
      setFormData({ ...formData, images });
    }
  };

  const handleRemoveExistingImage = (index) => {
    const updatedImages = [...existingImages];
    updatedImages.splice(index, 1);
    setExistingImages(updatedImages);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if user is authenticated
    if (!userId) {
      setMessage("❌ You must be logged in to update a business.");
      return;
    }

    setLoading(true);
    setMessage("");

    // Convert new images to base64
    const imagesBase64Promise = formData.images.length > 0 ?
      Promise.all(formData.images.map((image) => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.readAsDataURL(image);
        });
      })) :
      Promise.resolve([]);

    try {
      const newImagesBase64 = await imagesBase64Promise;

      // Combine existing and new images
      const allImages = [...existingImages, ...newImagesBase64];

      const businessData = {
        ...formData,
        categories: formData.categories.split(",").map((cat) => cat.trim()),
        images: allImages,
        userId: userId, // Explicitly set userId
        updatedAt: new Date().toISOString()
      };

      console.log("Updating business with data:", businessData);

      // Make sure this endpoint matches your backend structure
      const response = await Services(
        "AP",
        `/api/business/api/updateBusinesses/${businessId}`,
        "PUT",
        businessData,
        token
      );

      console.log("Update response:", response);

      if (response.status === 200) {
        setMessage("✅ Business updated successfully!");
        if (typeof onSuccess === 'function') {
          onSuccess();
        }
      } else {
        setMessage(`❌ Failed to update business: ${response.message || 'Unknown error'}`);
      }
    } catch (error) {
      console.error("Error updating business:", error);
      setMessage(`❌ An error occurred: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return <div className="form-container">Loading business data...</div>;
  }

  return (
    <div className="form-container">
      <h2 className="form-title">Update Business</h2>
      {message && <p className={`alert ${message.includes('✅') ? 'success' : 'error'}`}>{message}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Business Name</label>
          <input type="text" name="name" placeholder="Business Name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Address</label>
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Number</label>
          <input type="text" name="number" placeholder="Business Number" value={formData.number} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Categories</label>
          <select
            name="categories"
            value={formData.categories}
            onChange={handleChange}
            required
          >
            <option value="">Select a category</option>
            <option value="Auto Services">Auto Services</option>
            <option value="House Service">House Service</option>
            <option value="Plumbing">Plumbing</option>
            <option value="Restaurants">Restaurants</option>
            <option value="Technology">Technology</option>
            <option value="Cleaning Services">Cleaning Services</option>
            <option value="Landscaping">Landscaping</option>
            <option value="Tutoring">Tutoring</option>
            <option value="Delivery Services">Delivery Services</option>
            <option value="Personal Assistant">Personal Assistant</option>
            <option value="Handyman">Handyman</option>
            <option value="Carpentry">Carpentry</option>
            <option value="Painting Services">Painting Services</option>
            <option value="Laundry Services">Laundry Services</option>
            <option value="Event Planning">Event Planning</option>
            <option value="Childcare">Childcare</option>
            <option value="Elderly Care">Elderly Care</option>
            <option value="Gardening">Gardening</option>
            <option value="Mobile Phone Repair">Mobile Phone Repair</option>
            <option value="Furniture Assembly">Furniture Assembly</option>
            <option value="Hairdressing">Hairdressing</option>
            <option value="Beauty Services">Beauty Services</option>
            <option value="Cooking Services">Cooking Services</option>
            <option value="Fitness Trainer">Fitness Trainer</option>
            <option value="Pet Sitting">Pet Sitting</option>
            <option value="House Sitting">House Sitting</option>
            <option value="Taxi/Transportation">Taxi/Transportation</option>
            <option value="Construction">Construction</option>
            <option value="Graphic Design">Graphic Design</option>
            <option value="Photography">Photography</option>
            <option value="Web Development">Web Development</option>
            <option value="Freelance Writing">Freelance Writing</option>
          </select>
        </div>
        <div className="form-group">
          <label>Location</label>
          <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
        </div>

        {/* Display existing images with option to remove */}
        {existingImages.length > 0 && (
          <div className="form-group">
            <label>Existing Images</label>
            <div className="existing-images">
              {existingImages.map((img, index) => (
                <div key={index} className="existing-image">
                  <img
                    src={img}
                    alt={`Business image ${index}`}
                    style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveExistingImage(index)}
                    className="remove-image-btn"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="form-group">
          <label>Add New Images</label>
          <div
            className={`drop-zone ${dragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              multiple
              ref={inputRef}
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
            <button type="button" onClick={() => inputRef.current.click()}>Browse Images</button>
            <p>Drag and drop images here</p>
            {formData.images.length > 0 && (
              <p>{formData.images.length} new image(s) selected</p>
            )}
          </div>
        </div>

        <button type="submit" disabled={loading} className="submit-button">
          {loading ? "Updating..." : "Update Business"}
        </button>
      </form>
    </div>
  );
};

export default UpdateBusinessForm;