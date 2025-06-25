import { Link } from "react-router-dom";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="about-container">
      <div className="about-title-wrapper">
        <h1 className="title">(Project Title)</h1>
      </div>
      <div className="about-box">
        <div className="about-letter">
          Welcome to Team6’s Wellness Web App! <br />
          Our project is focused on helping users improve their sleep habits in
          a fun and engaging way. The main feature of our app is a virtual
          "sleep pet" that you take care of by maintaining healthy sleep
          routines. Track your sleep hours, set goals, and earn badges for
          consistency. The more you care for yourself, the happier your pet
          becomes!
          <br />
          <br />
          We hope our app helps users develop healthier sleep habits while
          enjoying a game-like experience. Thank you for using our app!
        </div>
      </div>
      <div className="button-group">
        <Link to="/" className="button">
          Go back
        </Link>
      </div>
    </div>
  );
}

export default AboutPage;
