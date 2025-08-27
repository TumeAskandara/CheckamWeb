import React from "react";
import "../styles/RecentActivities.css"; 
import { FaStar } from "react-icons/fa"; // Importing the star icon

const activities = [
  { 
    id: 1, 
    user: "Dee", 
    profilePic: "/images/user1.jpg",
    action: "wrote a review", 
    images: ["/images/review1.png"],  
    text: "We heard about this place from a friend who also saw it on Facebook...",
    rating: 5, 
    time: "52 minutes ago",
    business: "Dee’s Best Bite"
  },
  { 
    id: 2, 
    user: "Dee", 
    profilePic: "/images/user2.jpg",
    action: "wrote a review", 
    images: ["/images/review2.png"], 
    text: "Trust me, we had the most exciting experience. I am giving them a 5-star rating...",
    rating: 5,
    time: "1 hour ago",
    business: "Dee’s Best Bite"
  }
];

const RecentActivities = () => {
  return (
    <section className="recent-activities">
      <h2>Recent Activities</h2>
      <div className="activities-container">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-card">
            
            {/* User Profile & Timestamp */}
            <div className="activity-header">
              <img src={activity.profilePic} alt="User Profile" className="profile-pic" />
              <div>
                <p><strong>{activity.user}</strong> {activity.action}</p>
                <span className="activity-time">{activity.time}</span>
              </div>
            </div>

            {/* Images in a Row */}
            <div className="activity-images">
              {activity.images.map((img, index) => (
                <img key={index} src={img} alt={`Recent upload ${index + 1}`} className="activity-image" />
              ))}
            </div>

            {/* Review Details */}
            <div className="activity-details">
              <p className="activity-title"><strong>{activity.business}</strong></p>
              
              {/* Star Ratings */}
              <div className="rating">
                {Array.from({ length: activity.rating }).map((_, i) => (
                  <FaStar key={i} className="star-icon" />
                ))}
              </div>

              <p className="activity-text">{activity.text}</p>
              
              {/* Reaction Icons */}
              <div className="activity-reactions">
                👍 😍
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentActivities;
