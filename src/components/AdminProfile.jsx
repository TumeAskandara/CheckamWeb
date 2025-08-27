import React from "react";
import "../styles/AdminProfile.css";

const AdminProfile = () => {
  return (
    <div className="admin-profile">
      <img src="/images/admin-avatar.png" alt="Admin" />
      <div className="admin-info">
        <h3>Admin User</h3>
        <p>Administrator</p>
        <p>Full access to admin features and settings</p>
        <button>Change Password</button>
        <button>Edit Profile</button>
      </div>
    </div>
  );
};

export default AdminProfile;
