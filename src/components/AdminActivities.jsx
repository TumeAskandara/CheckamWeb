import React from "react";
import { FaBell, FaComment } from "react-icons/fa";
import "../styles/AdminActivities.css";

const activities = [
  { icon: <FaBell />, text: "New User Registered", name: "John Doe", time: "10 minutes ago" },
  { icon: <FaComment />, text: "New Review Added", name: "Product XYZ", time: "1 hour ago" },
];

const AdminActivities = () => {
  return (
    <div className="recent-activities">
      <h2>Recent Activities</h2>
      <p>Actions performed recently</p>
      <div className="activities">
        {activities.map((activity, index) => (
          <div key={index} className="activity">
            {activity.icon}
            <div>
              <p>{activity.text}</p>
              <small>{activity.name}</small>
              <span>{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminActivities;
