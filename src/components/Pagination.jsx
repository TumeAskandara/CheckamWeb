import React from "react";
import "../styles/Pagination.css";

const Pagination = () => {
  return (
    <div className="pagination">
      <button className="page-btn">1</button>
      <button className="page-btn">2</button>
      <button className="page-btn">3</button>
      <button className="page-btn">...</button>
      <button className="next-btn">Next Page</button>
    </div>
  );
};

export default Pagination;
