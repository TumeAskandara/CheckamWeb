



import React, { useState, useRef, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Services from '../services/service';
import "./CreateBusinessForm.css";
import Navbar from "./Navbar"

const CreateBusinessForm = ({ onSuccess }) => {
  // Get userId and token from Redux store
  const { userId, token } = useSelector(state => state.auth);

  // Form steps
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    description: "",
    number: "",
    categories: "",
    location: "",
    profilePhoto: null,
    images: [],
    userId: userId || "",
  });

  // Preview states
  const [profilePhotoPreview, setProfilePhotoPreview] = useState(null);
  const [imagesPreview, setImagesPreview] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  // Refs for file inputs
  const businessImagesRef = useRef(null);
  const profilePhotoRef = useRef(null);

  // Set userId from Redux store when component mounts or userId changes
  useEffect(() => {
    if (userId) {
      setFormData(prevData => ({
        ...prevData,
        userId: userId
      }));
    }
  }, [userId]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle profile photo selection
  const handleProfilePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ text: "Profile photo must be less than 5MB", type: "error" });
        return;
      }
      
      setFormData({ ...formData, profilePhoto: file });
      
      // Create preview URL
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setProfilePhotoPreview(reader.result);
      };
      
      // Clear any error message
      if (message.text.includes("profile")) {
        setMessage({ text: "", type: "" });
      }
    }
  };

  // Handle business images selection
  const handleImagesChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      // Check if too many images are being added
      if (formData.images.length + files.length > 10) {
        setMessage({ text: "Maximum 10 images allowed", type: "error" });
        return;
      }
      
      // Check file sizes
      const oversizedFiles = Array.from(files).filter(file => file.size > 5 * 1024 * 1024);
      if (oversizedFiles.length > 0) {
        setMessage({ text: "All images must be less than 5MB", type: "error" });
        return;
      }
      
      const newImages = Array.from(files);
      setFormData({ ...formData, images: [...formData.images, ...newImages] });
      
      // Create preview URLs
      const newPreviews = Array.from(files).map(file => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result);
        });
      });
      
      Promise.all(newPreviews).then(results => {
        setImagesPreview(prev => [...prev, ...results]);
      });
      
      // Clear any error message about images
      if (message.text.includes("image")) {
        setMessage({ text: "", type: "" });
      }
    }
  };

  // Handle drag and drop for images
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
    
    // Check if too many images are being added
    if (formData.images.length + files.length > 10) {
      setMessage({ text: "Maximum 10 images allowed", type: "error" });
      return;
    }
    
    // Check file sizes
    const oversizedFiles = Array.from(files).filter(file => file.size > 5 * 1024 * 1024);
    if (oversizedFiles.length > 0) {
      setMessage({ text: "All images must be less than 5MB", type: "error" });
      return;
    }
    
    if (files.length > 0) {
      const newImages = Array.from(files);
      setFormData({ ...formData, images: [...formData.images, ...newImages] });
      
      // Create preview URLs
      const newPreviews = Array.from(files).map(file => {
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.readAsDataURL(file);
          reader.onload = () => resolve(reader.result);
        });
      });
      
      Promise.all(newPreviews).then(results => {
        setImagesPreview(prev => [...prev, ...results]);
      });
      
      // Clear any error message about images
      if (message.text.includes("image")) {
        setMessage({ text: "", type: "" });
      }
    }
  };

  // Remove an image
  const removeImage = (index) => {
    const updatedImages = [...formData.images];
    updatedImages.splice(index, 1);
    
    const updatedPreviews = [...imagesPreview];
    updatedPreviews.splice(index, 1);
    
    setFormData({ ...formData, images: updatedImages });
    setImagesPreview(updatedPreviews);
  };

  // Remove profile photo
  const removeProfilePhoto = () => {
    setFormData({ ...formData, profilePhoto: null });
    setProfilePhotoPreview(null);
  };

  // Navigate through form steps
  const goToNextStep = () => {
    if (currentStep < totalSteps) {
      // Validate current step before proceeding
      if (validateCurrentStep()) {
        setCurrentStep(currentStep + 1);
        setMessage({ text: "", type: "" });
        window.scrollTo(0, 0);
      }
    }
  };

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setMessage({ text: "", type: "" });
      window.scrollTo(0, 0);
    }
  };

  // Validate each step before proceeding
  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1: // Basic Info
        if (!formData.name.trim()) {
          setMessage({ text: "Business name is required", type: "error" });
          return false;
        }
        if (!formData.description.trim()) {
          setMessage({ text: "Description is required", type: "error" });
          return false;
        }
        if (!formData.number.trim()) {
          setMessage({ text: "Contact number is required", type: "error" });
          return false;
        }
        return true;
        
      case 2: // Location
        if (!formData.address.trim()) {
          setMessage({ text: "Address is required", type: "error" });
          return false;
        }
        if (!formData.location.trim()) {
          setMessage({ text: "Location is required", type: "error" });
          return false;
        }
        return true;
        
      case 3: // Categories
        if (!formData.categories) {
          setMessage({ text: "Please select at least one category", type: "error" });
          return false;
        }
        return true;
        
      case 4: // Images
        // This validation happens when submitting
        return true;
        
      default:
        return true;
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Final validation before submitting
    if (!userId) {
      setMessage({ text: "You must be logged in to create a business", type: "error" });
      return;
    }
    
    if (!formData.profilePhoto) {
      setMessage({ text: "Please add a profile photo for your business", type: "error" });
      return;
    }
    
    if (formData.images.length === 0) {
      setMessage({ text: "Please add at least one business image", type: "error" });
      return;
    }
    
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      // Prepare form data for submission
      const businessData = {
        ...formData,
        userId: userId,
        categories: formData.categories.split(",").map(cat => cat.trim()),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Convert profile photo to base64
      const profilePhotoBase64 = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(formData.profilePhoto);
        reader.onload = () => resolve(reader.result);
      });

      // Convert images to base64
      const imagesBase64 = await Promise.all(
        formData.images.map((image) => {
          return new Promise((resolve) => {
            const reader = new FileReader();
            reader.readAsDataURL(image);
            reader.onload = () => resolve(reader.result);
          });
        })
      );

      // Add converted images to business data
      businessData.profilePhoto = profilePhotoBase64;
      businessData.images = imagesBase64;

      console.log("Sending data:", businessData);

      // Send data to server
      const response = await Services(
        "AP", 
        "/api/business/api/createBusiness", 
        "POST", 
        businessData
      );
      
      if (response.status === 200 || response.status === 201) {
        setMessage({ text: "Business created successfully!", type: "success" });
        
        // Reset form
        setFormData({
          name: "",
          address: "",
          description: "",
          number: "",
          categories: "",
          location: "",
          profilePhoto: null,
          images: [],
          userId: userId,
        });
        setProfilePhotoPreview(null);
        setImagesPreview([]);
        setCurrentStep(1);

        // Call success callback
        if (typeof onSuccess === 'function') {
          onSuccess();
        }
      } else {
        setMessage({ text: "Failed to create business", type: "error" });
      }
    } catch (error) {
      console.error("Error creating business:", error);
      setMessage({ text: "An error occurred while creating your business", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  // Render form based on current step
  const renderFormStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="form-step">
            <h3 className="step-title">Basic Information</h3>
            
            <div className="form-group">
              <label htmlFor="name">Business Name</label>
              <input 
                type="text" 
                id="name"
                name="name" 
                placeholder="Enter your business name" 
                value={formData.name} 
                onChange={handleChange} 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea 
                id="description"
                name="description" 
                placeholder="Describe your business..." 
                value={formData.description} 
                onChange={handleChange} 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="number">Contact Number</label>
              <input 
                type="text" 
                id="number"
                name="number" 
                placeholder="Enter contact phone number" 
                value={formData.number} 
                onChange={handleChange} 
              />
            </div>
          </div>
        );
        
      case 2:
        return (
          <div className="form-step">
            <h3 className="step-title">Location Details</h3>
            
            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input 
                type="text" 
                id="address"
                name="address" 
                placeholder="Enter complete street address" 
                value={formData.address} 
                onChange={handleChange} 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="location">City/Area</label>
              <input 
                type="text" 
                id="location"
                name="location" 
                placeholder="Enter city or area name" 
                value={formData.location} 
                onChange={handleChange} 
              />
            </div>
          </div>
        );
        
      case 3:
        return (
          <div className="form-step">
            <h3 className="step-title">Business Category</h3>
            
            <div className="form-group">
              <label htmlFor="categories">Select Category</label>
              <select
                id="categories"
                name="categories"
                value={formData.categories}
                onChange={handleChange}



              >
                <option value="">Select a category</option>
                <option value="Plumbers">Plumbers</option>
                <option value="Electricians">Electricians</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Mechanics">Mechanics</option>
                <option value="Carpenters">Carpenters</option>
                <option value="Painters">Cleaning Services</option>
                <option value="Construction Workers">Construction Workers</option>
                <option value="Repair Technicians">Repair Technicians</option>
                <option value="House Cleaners">House Cleaners</option>


  
              </select>
            </div>
          </div>
        );
        
      case 4:
        return (
          <div className="form-step">
            <h3 className="step-title">Upload Images</h3>
            
            <div className="form-group">
              <label>Profile Photo</label>
              <div className="profile-photo-section">
                <div className="upload-area">
                  <input
                    type="file"
                    accept="image/*"
                    ref={profilePhotoRef}
                    onChange={handleProfilePhotoChange}
                    style={{ display: 'none' }}
                  />
                  
                  {!profilePhotoPreview ? (
                    <div 
                      className="profile-photo-placeholder" 
                      onClick={() => profilePhotoRef.current.click()}
                    >
                      <div className="upload-icon">+</div>
                      <p>Add profile photo</p>
                      <span className="upload-hint">Click to upload</span>
                    </div>
                  ) : (
                    <div className="profile-photo-container">
                      <img 
                        src={profilePhotoPreview} 
                        alt="Business Profile" 
                        className="profile-photo-preview" 
                      />
                      <button 
                        type="button" 
                        className="remove-button" 
                        onClick={removeProfilePhoto}
                        aria-label="Remove profile photo"
                      >
                        ✖
                      </button>
                    </div>
                  )}
                </div>
                <p className="image-hint">This will be the main image for your business listing</p>
              </div>
            </div>
            
            <div className="form-group">
              <label>Business Gallery Images</label>
              <div 
                className={`drop-zone ${dragging ? 'dragging' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  ref={businessImagesRef}
                  onChange={handleImagesChange}
                  style={{ display: 'none' }}
                />
                
                <div className="upload-content">
                  <div className="upload-icon-large">+</div>
                  <h4>Upload Business Images</h4>
                  <p>Drag and drop images here or</p>
                  <button 
                    type="button" 
                    className="browse-button" 
                    onClick={() => businessImagesRef.current.click()}
                  >
                    Browse Files
                  </button>
                  <p className="upload-hint">Maximum 10 images, 5MB each</p>
                </div>
              </div>
              
              {imagesPreview.length > 0 && (
                <div className="gallery-preview">
                  <div className="gallery-count">
                    {formData.images.length} of 10 images
                  </div>
                  <div className="gallery-grid">
                    {imagesPreview.map((preview, index) => (
                      <div key={index} className="gallery-item">
                        <img 
                          src={preview} 
                          alt={`Business Gallery ${index + 1}`} 
                          className="gallery-image" 
                        />
                        <button 
                          type="button" 
                          className="remove-image" 
                          onClick={() => removeImage(index)}
                          aria-label="Remove image"
                        >
                          ✖
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="business-form-container">
      <div className="form-header">
        <h2 className="form-title">Create Your Business</h2>
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
          <div className="step-indicators">
            {[...Array(totalSteps)].map((_, index) => (
              <div 
                key={index} 
                className={`step-indicator ${currentStep > index ? 'completed' : ''} ${currentStep === index + 1 ? 'active' : ''}`}
              >
                {currentStep > index ? '✓' : index + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          <span className="message-icon">
            {message.type === 'success' ? '✅' : '⚠️'}
          </span>
          {message.text}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-content">
          {renderFormStep()}
        </div>
        
        <div className="form-navigation">
          {currentStep > 1 && (
            <button 
              type="button" 
              className="back-button" 
              onClick={goToPreviousStep}
              disabled={loading}
            >
              Back
            </button>
          )}
          
          {currentStep < totalSteps ? (
            <button 
              type="button" 
              className="next-button" 
              onClick={goToNextStep}
            >
              Continue
            </button>
          ) : (
            <button 
              type="submit" 
              className="submit-button" 
              disabled={loading}
            >
              {loading ? (
                <span className="loading-spinner"></span>
              ) : (
                "Create Business"
              )}
            </button>
          )}
        </div>
      </form>
      
      <div className="form-footer">
        <div className="step-text">
          Step {currentStep} of {totalSteps}: {
            currentStep === 1 ? "Basic Information" :
            currentStep === 2 ? "Location Details" :
            currentStep === 3 ? "Business Category" :
            "Upload Images"
          }
        </div>
      </div>
    </div>
  );
};

export default CreateBusinessForm;