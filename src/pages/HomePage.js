import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="hero-section text-center text-lg-start">
      <div className="row align-items-center g-4">
        <div className="col-lg-7">
          <span className="badge rounded-pill bg-dark text-white px-3 py-2 mb-3 shadow-sm">
            Welcome to SWE 645 Student Survey Portal
          </span>
          <h1 className="display-5 fw-bold mb-3">Share your George Mason University experience</h1>
          <p className="lead text-muted mb-4">
            Submit your feedback through the student survey form or explore previously submitted responses.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
            <Link to="/survey" className="btn btn-dark btn-lg px-4 shadow-sm rounded-pill">
              Fill Student Form
            </Link>
            <Link to="/list" className="btn btn-outline-dark btn-lg px-4 shadow-sm rounded-pill">
              View Submitted Surveys
            </Link>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card border-0 shadow-lg rounded-4 hero-card">
            <div className="card-body p-4">
              <h4 className="fw-bold mb-3">Why use this portal?</h4>
              <ul className="list-group list-group-flush text-start">
                <li className="list-group-item px-0">• Simple student survey submission</li>
                <li className="list-group-item px-0">• Clean, responsive design</li>
                <li className="list-group-item px-0">• Quick access to previous responses</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
