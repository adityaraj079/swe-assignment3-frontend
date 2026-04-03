import React, { useEffect, useState } from "react";
import { getSurveys, deleteSurvey } from "../services/surveyService";

function SurveyList() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        const response = await getSurveys();
        setSurveys(response.data);
      } catch (err) {
        console.error(err);
        setError("Unable to load surveys.");
      } finally {
        setLoading(false);
      }
    };

    fetchSurveys();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this survey?")) {
      try {
        await deleteSurvey(id);
        // Refresh the list
        const response = await getSurveys();
        setSurveys(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to delete survey.");
      }
    }
  };

  return (
    <div className="survey-page">
      <div className="text-center mb-4">
        <span className="badge bg-dark text-white px-3 py-2 rounded-pill mb-2">
          Survey Responses
        </span>
        <h2 className="fw-bold">Submitted Surveys</h2>
        <p className="text-muted mb-0">Browse the responses collected from students.</p>
      </div>

      {loading && <p className="text-center">Loading surveys...</p>}
      {error && <p className="text-danger text-center">{error}</p>}

      {!loading && !error && surveys.length === 0 && (
        <p className="text-center">No surveys submitted yet.</p>
      )}

      {!loading && !error && surveys.length > 0 && (
        <div className="table-responsive card border-0 shadow-lg rounded-4 p-3">
          <table className="table table-striped table-hover align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>City</th>
                <th>State</th>
                <th>Email</th>
                <th>Liked Most</th>
                <th>Interest Source</th>
                <th>Recommendation</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {surveys.map((survey) => (
                <tr key={survey.id} className="survey-row">
                  <td>{survey.first_name} {survey.last_name}</td>
                  <td>{survey.city || "—"}</td>
                  <td>{survey.state || "—"}</td>
                  <td>{survey.email || "—"}</td>
                  <td>{survey.liked_most || "—"}</td>
                  <td>{survey.interest_source || "—"}</td>
                  <td>{survey.recommendation || "—"}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm delete-btn"
                      onClick={() => handleDelete(survey.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default SurveyList;
