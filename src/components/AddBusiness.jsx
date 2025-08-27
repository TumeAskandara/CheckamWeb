import React from "react";
import "../styles/AddBusiness.css"; 

const AddBusiness = () => {
  return (
    <div className="add-business">
      <h2>Add New Business</h2>
      <p>Fill in the details below to add a new business</p>

      <div className="form-group">
        <label>Business Name</label>
        <input type="text" placeholder="Enter Business Name" />
      </div>

      <div className="form-group">
        <label>Category</label>
        <div className="category-options">
          <button className="category-btn">Restaurant</button>
          <button className="category-btn">Salon</button>
          <button className="category-btn">Retail</button>
        </div>
      </div>

      <button className="submit-btn">Submit</button>
    </div>
  );
};

export default AddBusiness;
