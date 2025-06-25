import { Link } from "react-router-dom";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="title-wrapper">
        <h1 className="title">(Project Title)</h1>
      </div>
      <div className="button-group">
        <Link to="/login" className="nav-button-link">
          <button>Login</button>
        </Link>
        <button>Create Acc</button>
        <button>About</button>
      </div>
    </div>
  );
}

export default LandingPage;
