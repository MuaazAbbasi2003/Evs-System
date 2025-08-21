import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import personal from "../../../assets/PNGs/Personal.png";
import employee from "../../../assets/PNGs/Employee.png";
import personal2 from "../../../assets/PNGs/pic3.png";

import "./Home.css";

export default function Home() {
  return (
    <div style={{ backgroundColor: "rgb(1,31,75)" }}>
      <div className=" text-white py-5">
        <div className="container">
          {/* Heading */}
          <div className="text-center mb-5">
            <h1 className="fw-bold mx-auto" style={{ maxWidth: "650px" }}>
              Verify & Confirm Employment Experiences With Ease
            </h1>
            <p className="text-light mx-auto" style={{ maxWidth: "750px" }}>
              Our platform simplifies employee recruitment with secure
              verification, easy search filters, and fast confirmation, making
              it easier to hire the right talent.
            </p>
          </div>

          {/* Cards Section */}
          <div className="row g-4" style={{ backgroundColor: "rgb(1,31,75)" }}>
            <div className="col-md-6 d-flex flex-column gap-4">
              {/* Card 1 */}
              <div
                className="card  text-white h-100"
                style={{ borderRadius: "16px" }}
              >
                <div className="card-body d-flex flex-column justify-content-center">
                  <h5 className="card-title fw-normal mb-3 text-left fs-2 w-75">
                    Search for Employees with Filters
                  </h5>
                  <p className="card-text mb-4 w-75 ">
                    Companies can search for employees using our convenient
                    search filters.
                  </p>
                  <div
                    className="mt-auto d-flex justify-content-center
                  "
                  >
                    <img
                      src={personal2}
                      alt="filters"
                      style={{
                        width: "85%",
                        height: "auto",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div
                className="card  text-white h-100"
                style={{ borderRadius: "16px" }}
              >
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-normal mb-3 text-left fs-2 w-75">
                    Streamlined Employee Recruitment Process
                  </h5>
                  <p className="card-text mb-4 w-75">
                    Our platform streamlines the employee recruitment process
                    for companies.
                  </p>
                  <div className="mt-auto d-flex justify-content-start">
                    <img
                      src={personal}
                      alt="profile"
                      style={{
                        width: "85%",
                        height: "auto",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div
                className="card  text-white h-100"
                style={{ borderRadius: "16px" }}
              >
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-normal mb-3 fs-2 w-75">
                    Request Confirmation from Companies
                  </h5>
                  <p className="card-text mb-4 w-75">
                    Employees can request confirmation from companies through
                    our platform.
                  </p>
                  <div className="mt-auto d-flex justify-content-start">
                    <img
                      src={employee}
                      alt="company"
                      style={{
                        width: "90%",
                        height: "auto",
                        objectFit: "contain",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
