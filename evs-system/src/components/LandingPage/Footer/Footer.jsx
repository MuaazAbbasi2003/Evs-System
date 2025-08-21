import React from "react";
import "./Footer.css";
import FirstFooter from "./first-footer"; // Corrected import name

function Footer() {
  return (
    <>
      <FirstFooter /> {/* Corrected component usage */}
      <div className="footer-main">
        <div className="footer-text">
          <div className="By">
            <h1>By</h1>
          </div>
          <div className="line">
            <h1>|</h1>
          </div>
          <div className="name-text">
            <div className="logo-circle"></div>
            <h1>ERM System</h1>
          </div>
        </div>

        <div className="para">
          <p>
            Where opportunities meet authenticity, we bring companies and
            employees together on a trusted platform, helping both sides connect
            with confidence. Join today to experience secure hiring and genuine
            career growth.
          </p>
          <p className="copyright">
            Copyright © 2025 evs.com all rights reserved.
          </p>
        </div>

        <div className="links-container">
          <a
            href="https://www.evs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="links"
          >
            Privacy Policy
          </a>
          <a
            href="https://www.evs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="links"
          >
            Website Terms
          </a>
          <a
            href="https://www.evs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="links"
          >
            Accessibility
          </a>
        </div>
      </div>
    </>
  );
}

export default Footer;
