import React, { useState } from "react";
import { submitSurvey } from "../services/surveyService";

const initialFormData = {
  first_name: "",
  last_name: "",
  street: "",
  city: "",
  state: "",
  zip_code: "",
  phone: "",
  email: "",
  date_of_survey: "",
  liked_most: [],
  interest_source: "",
  other_interest: "",
  recommendation: ""
};

const formatPhoneNumber = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 10);

  if (digits.length === 0) {
    return "";
  }

  if (digits.length < 4) {
    return digits;
  }

  if (digits.length < 7) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  }

  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
};

function SurveyForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [statusMessage, setStatusMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === "phone" ? formatPhoneNumber(value) : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue
    }));
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    let updated = [...formData.liked_most];

    if (checked) {
      updated.push(value);
    } else {
      updated = updated.filter((item) => item !== value);
    }

    setFormData((prev) => ({
      ...prev,
      liked_most: updated
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      liked_most: formData.liked_most.join(","),
      interest_source: formData.interest_source === "Other" ? formData.other_interest : formData.interest_source
    };

    try {
      await submitSurvey(payload);
      setStatusMessage({
        type: "secondary",
        text: "Survey submitted successfully."
      });
      setFormData({ ...initialFormData });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error(error);
      setStatusMessage({
        type: "danger",
        text: "Error submitting survey. Please try again."
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="survey-page">
      <div className="text-center mb-4">
        <span className="badge bg-dark text-white px-3 py-2 rounded-pill mb-2">
          Student Feedback Form
        </span>
        <h2 className="fw-bold">Student Survey Form</h2>
        <p className="text-muted mb-0">
          Fields marked <span className="text-danger fw-bold">*</span> are required.
        </p>
      </div>

      {statusMessage.text && (
        <div className={`alert alert-${statusMessage.type} rounded-4 shadow-sm`} role="alert">
          {statusMessage.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="card border-0 shadow-lg rounded-4 p-4 p-md-5">
        <h5 className="mb-3">Personal Information</h5>

        <div className="row mb-3">
          <div className="col-md-6 mb-3 mb-md-0">
            <label className="form-label fw-semibold">
              First Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="First Name"
              name="first_name"
              value={formData.first_name}
              required
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">
              Last Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Last Name"
              name="last_name"
              value={formData.last_name}
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">
            Street Address <span className="text-danger">*</span>
          </label>
          <input
            type="text"
            className="form-control"
            placeholder="Street Address"
            name="street"
            value={formData.street}
            required
            onChange={handleChange}
          />
        </div>

        <div className="row mb-3">
          <div className="col-md-4 mb-3 mb-md-0">
            <label className="form-label fw-semibold">
              City <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="City"
              name="city"
              value={formData.city}
              required
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4 mb-3 mb-md-0">
            <label className="form-label fw-semibold">
              State <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="State"
              name="state"
              value={formData.state}
              required
              onChange={handleChange}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-semibold">
              Zip Code <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Zip Code"
              name="zip_code"
              value={formData.zip_code}
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6 mb-3 mb-md-0">
            <label className="form-label fw-semibold">
              Phone <span className="text-danger">*</span>
            </label>
            <input
              type="tel"
              className="form-control"
              placeholder="(123) 456-7890"
              name="phone"
              value={formData.phone}
              required
              inputMode="numeric"
              pattern="\(\d{3}\) \d{3}-\d{4}"
              title="Phone number must be in the format (123) 456-7890"
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label fw-semibold">
              Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              name="email"
              value={formData.email}
              required
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="form-label fw-semibold">
            Date of Survey <span className="text-danger">*</span>
          </label>
          <input
            type="date"
            className="form-control"
            name="date_of_survey"
            value={formData.date_of_survey}
            required
            onChange={handleChange}
          />
        </div>

        <h5 className="mb-3">What did you like most?</h5>

        <div className="mb-3">
          {["Students", "Location", "Campus", "Atmosphere", "Dorm Rooms", "Sports"].map((item) => (
            <div className="form-check form-check-inline" key={item}>
              <input
                className="form-check-input"
                type="checkbox"
                value={item}
                checked={formData.liked_most.includes(item)}
                onChange={handleCheckboxChange}
              />
              <label className="form-check-label">{item}</label>
            </div>
          ))}
        </div>

        <h5 className="mb-3">How did you become interested?</h5>

        <div className="mb-3">
          {["Friends", "Television", "Internet", "Other"].map((item) => (
            <div className="form-check form-check-inline" key={item}>
              <input
                className="form-check-input"
                type="radio"
                name="interest_source"
                value={item}
                checked={formData.interest_source === item}
                onChange={handleChange}
              />
              <label className="form-check-label">{item}</label>
            </div>
          ))}
        </div>

        {formData.interest_source === "Other" && (
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Please specify <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter other source"
              name="other_interest"
              value={formData.other_interest}
              required
              onChange={handleChange}
            />
          </div>
        )}

        <h5 className="mb-3">Likelihood of Recommendation</h5>

        <div className="mb-4">
          <select
            className="form-select"
            name="recommendation"
            value={formData.recommendation}
            onChange={handleChange}
          >
            <option value="">Select</option>
            <option value="Very Likely">Very Likely</option>
            <option value="Likely">Likely</option>
            <option value="Unlikely">Unlikely</option>
          </select>
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-dark btn-lg px-5 rounded-pill shadow-sm">
            Submit Survey
          </button>
        </div>
      </form>
    </div>
  );
}

export default SurveyForm;