import React from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <div className={styles.mainDiv}>
      <nav className="navbar navbar-expand-lg bg-white" id={styles.Nav1}>
        <div className="container-fluid">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <span
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                backgroundColor: "#00CC83",
                display: "inline-block",
                marginRight: "8px",
              }}
            ></span>
            <span className="fw-medium">EVS System</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse  justify-content-between "
            id="navbarNav"
          >
            <div>
              <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link" href="#" id={styles.anchor1}>
                    Verified Companies
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#" id={styles.anchor2}>
                    Verified Employers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <ul className="navbar-nav mb-2 mb-lg-0">
                <li className="nav-item">
                  <button
                    className="btn  me-3 
                   px-4"
                    id={styles.button1}
                  >
                    Login
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn  px-3" id={styles.button2}>
                    Get Started
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
