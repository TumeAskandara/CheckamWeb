import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Services from '../services/service';
import './CreateBusinessForm.css';

const DeleteBusinessComponent = ({ businessId, businessName, onSuccess, onCancel }) => {
  // Get user data from Redux store
  const { userId, token } = useSelector(state => state.auth);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleDelete = async () => {
    // Check if user is authenticated
    if (!userId) {
      setMessage("❌ You must be logged in to delete a business.");
      return;
    }
    
    setLoading(true);
    setMessage("");

    try {
      console.log("Deleting business with ID:", businessId);
      console.log("Using token:", token);
      
      // Use the EXACT path format that works with your backend
      const response = await Services(
        "AP", 
        `/api/business/api/deleteBusiness/${businessId}`, 
        "DELETE",
        token
      );
      
      console.log("Delete response:", response);
      
      if (response && response.status === 200) {
        setMessage("✅ Business deleted successfully!");
        if (typeof onSuccess === 'function') {
          // Wait a moment to show the success message before redirecting
          setTimeout(() => {
            onSuccess();
          }, 1500);
        }
      } else {
        const errorMsg = response?.body?.error || response?.body?.meta?.statusDescription || 'Unknown error';
        setMessage(`❌ Failed to delete business: ${errorMsg}`);
      }
    } catch (error) {
      console.error("Error deleting business:", error);
      setMessage(`❌ An error occurred while deleting the business: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Delete Business</h2>
      {message && <p className={`alert ${message.includes('✅') ? 'success' : 'error'}`}>{message}</p>}
      
      <div className="delete-confirmation">
        <p>Are you sure you want to delete <strong>{businessName}</strong>?</p>
        <p className="warning">This action cannot be undone.</p>
        
        <div className="button-group">
          <button 
            onClick={handleDelete} 
            disabled={loading} 
            className="submit-button delete-button"
          >
            {loading ? "Deleting..." : "Yes, Delete Business"}
          </button>
          
          <button 
            onClick={onCancel} 
            disabled={loading} 
            className="cancel-button"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBusinessComponent;