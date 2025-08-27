import React from "react";
import "../styles/UploadedImages.css"; 

const uploadedImages = [
  { id: 1,  status: "Verified", date: "25 Jan 2023" },
  { id: 2,  status: "Pending Approval", date: "10 Feb 2023" },
  { id: 3,  status: "Unverified", date: "15 Feb 2023" },
];

const UploadedImages = () => {
  return (
    <section className="uploaded-images">
      <h2>Uploaded Images</h2>
      <div className="image-container">
        {uploadedImages.map((img) => (
          <div key={img.id} className="image-card">
            <span className="status">{img.status}</span>
            <img src={img.src} alt="Uploaded" />
            <p>Uploaded on {img.date}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UploadedImages;
