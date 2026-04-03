import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SurveyForm from "./pages/SurveyForm";
import SurveyList from "./pages/SurveyList";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-shell">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
          <div className="container">
            <Link to="/" className="navbar-brand fw-bold">
              SWE 645 Survey Portal
            </Link>

            <div className="d-flex gap-2 ms-auto">
              <Link to="/survey" className="btn btn-light rounded-pill px-3 fw-semibold">
                Student Form
              </Link>
              <Link to="/list" className="btn btn-outline-light rounded-pill px-3 fw-semibold">
                View Surveys
              </Link>
            </div>
          </div>
        </nav>

        <main className="container py-5">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/survey" element={<SurveyForm />} />
            <Route path="/list" element={<SurveyList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;