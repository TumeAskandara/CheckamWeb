import React from "react";
import { FaUser, FaLaptopCode } from "react-icons/fa";
import { MdAdd } from "react-icons/md";
import "../styles/UserManagement.css"; 
const users = [
  { id: 1, name: "Mr Dee", role: "Admin", icon: <FaUser size={40} /> },
  { id: 2, name: "Small Bimme", role: "Moderator", icon: "👩‍💻" },
  { id: 3, name: "Hello There", role: "Editor", icon: <FaLaptopCode size={40} /> },
];

const UserManagement = () => {
  return (
    <div className="user-management">
      <h2>User Management</h2>
      <p>Manage users and their permissions</p>
      <button className="add-user-btn">
        <MdAdd size={20} /> Add User
      </button>

      <div className="user-list">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-icon">{user.icon}</div>
            <p className="user-name">{user.name}</p>
            <p className="user-role">{user.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserManagement;
