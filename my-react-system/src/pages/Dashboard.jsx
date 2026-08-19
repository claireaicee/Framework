import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <div className="card">
        <h2>Welcome</h2>
        <hr />
        <p>This is the Home page, rendered at the "/" route.</p>
        <div className="card-buttons">
          <button className="btn-primary" onClick={() => navigate("/profile")}>
            Go to Profile
          </button>
          <button className="btn-outline" onClick={() => navigate("/state")}>
            Go to State Demo
          </button>
        </div>
      </div>
    </div>
  );
}