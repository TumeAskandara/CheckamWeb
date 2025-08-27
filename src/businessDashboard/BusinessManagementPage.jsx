import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import Services from '../services/service';
import CreateBusinessForm from './CreateBusinessForm';
import UpdateBusinessForm from './UpdateBusinessForm';
import DeleteBusinessComponent from './DeleteBusinessComponent';
import './BusinessManagement.css';
import Navbar from './Navbar';


const BusinessManagementPage = () => {
  // Get user data from Redux store
  const { userId, token } = useSelector(state => state.auth);
  
  // For debugging purposes
  const authState = useSelector(state => state.auth);
  console.log("Auth State:", authState);
  
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [action, setAction] = useState(null); // 'create', 'update', or 'delete'
  const [authError, setAuthError] = useState('');

 useEffect(() => {
  // Check if user is logged in
  if (!userId) {
    setAuthError('You must be logged in to manage businesses.');
    setLoading(false);
    console.log("UserId: ", userId);
    return;
  } else {
    setAuthError('');
  }
  
  fetchUserBusinesses();
}, [userId, token]); // Add token back

const fetchUserBusinesses = async () => {
  if (!userId || !token) return;
  
  setLoading(true);
  setError('');
  
  try {
    const response = await Services(
      "AP", 
      `/api/business/getBusinessByUserId/${userId}`, 
      "GET",
      token
    );

    console.log("Business response:", response);
    console.log("Response type:", typeof response.body);
    console.log("Is Array:", Array.isArray(response.body));
    
    // Make sure we're handling the data correctly
    if (response && response.body) {
      // If it's an array, use it directly
      if (Array.isArray(response.body)) {
        setBusinesses(response.body);
      } 
      // If it's not an array but has a data property that is an array
      else if (response.body.data && Array.isArray(response.body.data)) {
        setBusinesses(response.body.data);
      }
      // Otherwise, try to find any array in the response
      else {
        // Try to extract businesses from whatever structure is returned
        const possibleData = Object.values(response.body).find(val => Array.isArray(val));
        setBusinesses(possibleData || []);
      }
    } else {
      setBusinesses([]);
    }
  } catch (error) {
    console.error("Error fetching businesses:", error);
    setError('Failed to load your businesses. Please try again later.');
    setBusinesses([]);
  } finally {
    setLoading(false);
  }
};
  const handleCreateClick = () => {
    setSelectedBusiness(null);
    setAction('create');
  };

  const handleUpdateClick = (business) => {
    setSelectedBusiness(business);
    setAction('update');
  };

  const handleDeleteClick = (business) => {
    console.log("Delete clicked for business:", business);
    console.log("Business ID:", business.id);
    setSelectedBusiness(business);
    setAction('delete');
  };

  const handleActionSuccess = () => {
    // Reset state and fetch updated list
    setSelectedBusiness(null);
    setAction(null);
    fetchUserBusinesses();
  };

  const handleCancel = () => {
    setSelectedBusiness(null);
    setAction(null);
  };

  // If user is not authenticated
  if (authError) {
    return (
      <div className="business-management-container">
        <div className="auth-error">
          <h2>{authError}</h2>
          <p>Please log in to access this page.</p>
          <button 
            onClick={() => window.location.href = '/login'}
            className="action-button create-button"
            style={{ marginTop: '20px' }}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // If loading and no businesses yet
  if (loading && businesses.length === 0) {
    return (
      <div className="business-management-container">
        <div className="loading">Loading your businesses</div>
      </div>
    );
  }

  // If an action is selected, show the appropriate component
  if (action === 'create') {
    return (
      <div className="business-management-container">
        <button className="back-button" onClick={handleCancel}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span style={{ marginLeft: '8px' }}>Back to Business List</span>
        </button>
        <div className="form-container">
          <h2 className="form-title">Create Lis</h2>
          <CreateBusinessForm onSuccess={handleActionSuccess} />
        </div>
      </div>
    );
  }

  if (selectedBusiness && action === 'update') {
    return (
      <div className="business-management-container">
        <button className="back-button" onClick={handleCancel}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span style={{ marginLeft: '8px' }}>Back to Business List</span>
        </button>
        <div className="form-container">
          <h2 className="form-title">Update Business</h2>
          <UpdateBusinessForm 
            businessId={selectedBusiness.id} 
            onSuccess={handleActionSuccess} 
          />
        </div>
      </div>
    );
  }

  if (selectedBusiness && action === 'delete') {
    return (
      <div className="business-management-container">
        <button className="back-button" onClick={handleCancel}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span style={{ marginLeft: '8px' }}>Back to Business List</span>
        </button>
        <DeleteBusinessComponent
          businessId={selectedBusiness.id}
          businessName={selectedBusiness.name}
          onSuccess={handleActionSuccess}
          onCancel={handleCancel}
        />
      </div>
    );
  }

  return (
    <div className="business-management-container">
      <Navbar />
      <div className="management-header">
      
        
        <button 
          onClick={handleCreateClick}
          className="action-button create-button"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Create Listing
        </button>
      </div>
       
      {error && <div className="error-message">{error}</div>}
      
      {businesses.length === 0 ? (
        <div className="no-businesses">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#8492a6" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <p>You don't have any businesses yet.</p>
          <button 
            onClick={handleCreateClick}
            className="action-button create-button"
          >
            Create Your First Business
          </button>
        </div>
      ) : (
        <div className="business-list">
          {businesses.map((business) => (
            <div key={business.id} className="business-card">
              {business.images && business.images.length > 0 ? (
                <div className="business-thumbnail">
                  <img 
                    src={business.images[0]} 
                    alt={business.name}
                  />
                </div>
              ) : (
                <div className="business-thumbnail" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e0e6ed' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8492a6" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
              )}
              
              <div className="business-info">
                <h3>{business.name}</h3>
                <p><strong>Category:</strong> {Array.isArray(business.categories) ? business.categories.join(", ") : business.categories || 'Not specified'}</p>
                <p><strong>Location:</strong> {business.location || 'Not specified'}</p>
              </div>
              
              <div className="business-actions">
                <button 
                  onClick={() => handleUpdateClick(business)}
                  className="action-button update-button"
                >
                  Update
                </button>
                <button 
                  onClick={() => handleDeleteClick(business)}
                  className="action-button delete-button"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BusinessManagementPage;