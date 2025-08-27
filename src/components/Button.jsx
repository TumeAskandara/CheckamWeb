import React from "react";
import "../styles/Button.css"; 

const Button = ({ text, onClick, type = "primary , seconday" }) => {
  return (
    <button className={`btn btn-${type}`} onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;
