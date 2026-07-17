import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      {/* Features Section */}
      <div className="container my-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Why Choose SolarSense AI?</h2>
          <p className="text-muted">
            AI-powered solar recommendations for Homes and Agriculture.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow border-0 h-100 text-center p-4">
              <h1>🤖</h1>
              <h4>AI Analysis</h4>
              <p>
                AI analyzes your electricity usage and recommends the best solar
                solution.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 h-100 text-center p-4">
              <h1>☀️</h1>
              <h4>Solar Recommendation</h4>
              <p>
                Get the right solar panel size, estimated cost, subsidy and ROI.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 h-100 text-center p-4">
              <h1>💰</h1>
              <h4>Save Money</h4>
              <p>
                Reduce electricity bills and recover your investment faster.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Category Section */}
      <div className="container my-5">
        <h2 className="text-center fw-bold mb-5">
          Choose Your Category
        </h2>

        <div className="row g-4">

          <div className="col-md-6">
            <div className="card shadow-lg border-0 text-center p-5 h-100">
              <h1 style={{ fontSize: "70px" }}>🏠</h1>

              <h3 className="mt-3">Home Users</h3>

              <p className="text-muted">
                Upload your home details and get the perfect solar
                recommendation with AI.
              </p>

              <Link
                to="/home-solar"
                className="btn btn-success btn-lg mt-3"
              >
                Select Home
              </Link>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-lg border-0 text-center p-5 h-100">
              <h1 style={{ fontSize: "70px" }}>🌾</h1>

              <h3 className="mt-3">Agriculture</h3>

              <p className="text-muted">
                Analyze farm requirements and get AI-powered solar pump
                recommendations.
              </p>

              <Link
                to="/farm-solar"
                className="btn btn-success btn-lg mt-3"
              >
                Select Agriculture
              </Link>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}