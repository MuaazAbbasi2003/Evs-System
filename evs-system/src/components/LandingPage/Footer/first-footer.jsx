import React from "react";
import "./first-footer.css";
import image1 from "../../../assets/SVGs/email_Icon.svg";

function FirstFooter() {
  return (
    <div className="main">
      <div className="first-content">
        <div className="first-content-logo"></div>
        <h1>ERM System</h1>
      </div>

      <div className="second-content">
        <h1>Subscribe Our Newsletter</h1>
      </div>

      <div className="subscribe-container">
        <div className="subscribe-input-container">
          <img src={image1} alt="Email Icon" />
          <input
            type="text"
            placeholder="Enter your email"
            className="subscribe-input"
          />
        </div>
        <button className="subscribe-button">Subscribe</button>
      </div>
    </div>
  );
}

export default FirstFooter;
