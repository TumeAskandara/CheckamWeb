import React from "react";
import { FaTimes, FaPause, FaTrash, FaCheck, FaSearch } from "react-icons/fa";
import "../styles/AdminActions.css";

const actions = [
  { icon: <FaTimes />, text: "Delete Business" },
  { icon: <FaPause />, text: "Suspend Account" },
  { icon: <FaTrash />, text: "Delete Comment" },
  { icon: <FaCheck />, text: "Approve Business Account" },
  { icon: <FaSearch />, text: "Monitor System Performance" },
];

const AdminActions = () => {
  return (
    <div className="admin-actions">
      <h2>Admin Actions</h2>
      <p>Tasks for Admin</p>
      <div className="actions">
        {actions.map((action, index) => (
          <div key={index} className="action">
            {action.icon}
            <p>{action.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminActions;
