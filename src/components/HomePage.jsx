import { Link } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-container">
      <div className="home-title-wrapper">
        <h1 className="title">(Project Title)</h1>
      </div>
      <div className="life-container">
        <img className="pet-icon" src="catlogo.png" alt="Pet Icon" />
        <span className="pet-name">Pet Name</span>
        <span className="label">Status</span>
        <span className="icon">🔥</span>
        <span className="value">1000</span>
      </div>
    </div>
  );
}

export default HomePage;
