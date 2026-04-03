import React, { useEffect, useState } from "react";
import { getSurveys, deleteSurvey } from "../services/surveyService";

function SurveyList() {
  const [surveys, setSurveys] = useState([]);

  const fetchSurveys = async () => {
    try {
      const res = await getSurveys();
      setSurveys(res.data);
    } catch (err) {
      console.error("Error fetching surveys", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this survey?")) return;

    try {
      await deleteSurvey(id);
      fetchSurveys(); // refresh after delete
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  useEffect(() => {
    fetchSurveys();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Survey Records</h2>

      <div className="card shadow p-3">
        <div className="table-responsive">
          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>City</th>
                <th>Email</th>
                <th>Date</th>
                <th>Liked Most</th>
                <th>Interest</th>
                <th>Recommendation</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {surveys.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center">
                    No records found
                  </td>
                </tr>
              ) : (
                surveys.map((survey) => (
                  <tr key={survey.id}>
                    <td>{survey.id}</td>
                    <td>{survey.first_name} {survey.last_name}</td>
                    <td>{survey.city}</td>
                    <td>{survey.email}</td>
                    <td>{survey.date_of_survey}</td>
                    <td>{survey.liked_most}</td>
                    <td>{survey.interest_source}</td>
                    <td>{survey.recommendation}</td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(survey.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default SurveyList;