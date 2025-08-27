import React from "react";

const SocialButton = ({ text, onClick }) => {
  return (
    <button className="social-button" onClick={onClick}>
      {text}
    </button>
  );
};

export default SocialButton;
