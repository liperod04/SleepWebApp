import { Link } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  return (
    <div className="login-container">
      <div className="login-title-wrapper">
        <h1 className="title">(Project Title)</h1>
      </div>
      <div className="login-box">
        <h2>Log in:</h2>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
      </div>
      <Link to="/home">
        <button>Log in</button>
      </Link>
    </div>
  );
}

export default LoginPage;
