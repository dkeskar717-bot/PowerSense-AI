import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="container text-center py-5">
      <h1 className="display-3 fw-bold text-success">
        SolarSense AI
      </h1>

      <p className="lead mt-3">
        AI Powered Solar Recommendation Platform for Home & Agriculture
      </p>

      <Link to="/dashboard" className="btn btn-success btn-lg mt-4">
        Get Started
      </Link>
    </div>
  );
}