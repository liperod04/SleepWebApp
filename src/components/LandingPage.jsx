import { Link } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="landing-title-wrapper">
        <h1 className="title">(Project Title)</h1>
      </div>
      <div className="button-group">
        <Link to="/login" className="button">
          Login
        </Link>
        <Link to="/create" className="button">
          Create Acc
        </Link>
        <Link to="/about" className="button">
          About
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;
