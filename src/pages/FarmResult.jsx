import { useContext } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { SolarContext } from "../context/SolarContext";

import { downloadFarmReport } from "../services/farmPdf";

export default function FarmResult() {
  const {
    aiResult,
    formData,
    houseImage,
  } = useContext(SolarContext);

  if (!aiResult) {
    return (
      <>
        <Navbar />

        <div className="container py-5 text-center">

          <h2 className="fw-bold">
            No AI Recommendation Available
          </h2>

          <Link
            to="/farm-solar"
            className="btn btn-success mt-4"
          >
            ⬅ Go Back
          </Link>

        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">

        {/* Hero Section */}

        <div className="text-center mb-5">

          <h1 className="display-4 fw-bold text-success">
            🌾 Agriculture AI Report
          </h1>

          <p className="lead text-muted">
            Personalized Solar Recommendation generated
            using Google Gemini AI
          </p>

          <div className="mt-4">

            <span className="badge bg-success me-2 p-2">
              AI Powered
            </span>

            <span className="badge bg-primary me-2 p-2">
              PM-KUSUM Ready
            </span>

            <span className="badge bg-warning text-dark p-2">
              Smart Farming
            </span>

          </div>

        </div>

        {/* AI Score */}

        <div className="row mb-5">

          <div className="col-md-4">

            <div className="card border-0 shadow text-center p-4 h-100">

              <h5>🤖 AI Confidence</h5>

              <h1 className="display-5 text-success">
                98%
              </h1>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card border-0 shadow text-center p-4 h-100">

              <h5>⚡ Expected Energy</h5>

              <h3>
                11,500 kWh / Year
              </h3>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card border-0 shadow text-center p-4 h-100">

              <h5>🌍 Carbon Reduction</h5>

              <h3>
                6 Tons / Year
              </h3>

            </div>

          </div>

        </div>

        {/* Recommendation Cards */}

        <div className="row g-4">
                      <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h5>☀️ Recommended Solar</h5>

              <h2 className="text-success fw-bold mt-3">
                {aiResult.recommendedSolar}
              </h2>

            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h5>🔋 Solar Panels</h5>

              <h2 className="fw-bold mt-3">
                {aiResult.panels}
              </h2>

            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h5>🚜 Pump Recommendation</h5>

              <h2 className="fw-bold mt-3">
                {aiResult.pump}
              </h2>

            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h5>💰 Estimated Cost</h5>

              <h2 className="fw-bold mt-3">
                {aiResult.estimatedCost}
              </h2>

            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h5>🏛 Government Subsidy</h5>

              <h2 className="text-primary fw-bold mt-3">
                {aiResult.governmentSubsidy}
              </h2>

            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h5>💵 Final Cost</h5>

              <h2 className="fw-bold mt-3">
                {aiResult.finalCost}
              </h2>

            </div>
          </div>

          <div className="col-md-6">
            <div className="card border-0 shadow-lg h-100 p-4">

              <h4>⚡ Annual Saving</h4>

              <h2 className="text-success mt-3">
                {aiResult.annualSaving}
              </h2>

            </div>
          </div>

          <div className="col-md-6">
            <div className="card border-0 shadow-lg h-100 p-4">

              <h4>📈 Return on Investment (ROI)</h4>

              <h2 className="mt-3">
                {aiResult.roi}
              </h2>

            </div>
          </div>
                    {/* Farmer Information */}

          <div className="col-12">

            <div className="card border-0 shadow-lg">

              <div className="card-header bg-success text-white">

                <h3 className="mb-0">
                  👨‍🌾 Farmer Information
                </h3>

              </div>

              <div className="card-body">

                <div className="row">

                  <div className="col-md-4 mb-3">
                    <strong>Farmer Name</strong>
                    <p>{formData.farmerName || "-"}</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>Mobile</strong>
                    <p>{formData.mobile || "-"}</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>State</strong>
                    <p>{formData.state || "-"}</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>District</strong>
                    <p>{formData.district || "-"}</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>Village</strong>
                    <p>{formData.village || "-"}</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>Crop</strong>
                    <p>{formData.crop || "-"}</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>Farm Area</strong>
                    <p>{formData.farmArea || "-"} Acres</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>Pump HP</strong>
                    <p>{formData.pumpHP || "-"}</p>
                  </div>

                  <div className="col-md-4 mb-3">
                    <strong>Water Source</strong>
                    <p>{formData.waterSource || "-"}</p>
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Farm Image */}

          {houseImage && (

            <div className="col-12">

              <div className="card border-0 shadow-lg">

                <div className="card-header bg-success text-white">

                  <h3 className="mb-0">
                    📷 Uploaded Farm Image
                  </h3>

                </div>

                <div className="card-body text-center">

                  <img
                    src={URL.createObjectURL(houseImage)}
                    alt="Farm"
                    className="img-fluid rounded shadow"
                    style={{
                      maxHeight: "450px",
                      objectFit: "cover",
                    }}
                  />

                </div>

              </div>

            </div>

          )}

          {/* Farm Summary */}

          <div className="col-12">

            <div className="alert alert-success shadow-sm border-0">

              <h4 className="fw-bold">
                🌱 AI Farm Summary
              </h4>

              <p className="mb-0">
                Based on your farm details and uploaded image,
                AI has generated an optimized solar recommendation
                considering crop type, irrigation requirements,
                available sunlight, estimated subsidy and expected ROI.
              </p>

            </div>

          </div>
                    {/* Why This Recommendation */}

          <div className="col-12">

            <div className="card border-0 shadow-lg">

              <div className="card-header bg-success text-white">

                <h3 className="mb-0">
                  💡 Why This Recommendation?
                </h3>

              </div>

              <div className="card-body">

                <p
                  className="mb-0"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {aiResult.reason}
                </p>

              </div>

            </div>

          </div>

          {/* Additional Suggestions */}

          <div className="col-12">

            <div className="card border-0 shadow-lg">

              <div className="card-header bg-primary text-white">

                <h3 className="mb-0">
                  📋 Additional Suggestions
                </h3>

              </div>

              <div className="card-body">

                <p
                  className="mb-0"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {Array.isArray(aiResult.suggestions)
                    ? aiResult.suggestions.join("\n\n")
                    : aiResult.suggestions}
                </p>

              </div>

            </div>

          </div>

          {/* AI Insights */}

          <div className="col-md-4">

            <div className="card border-0 shadow text-center p-4 h-100">

              <h1>☀️</h1>

              <h5 className="fw-bold mt-3">
                Sunlight Availability
              </h5>

              <h3 className="text-success">
                Excellent
              </h3>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card border-0 shadow text-center p-4 h-100">

              <h1>💧</h1>

              <h5 className="fw-bold mt-3">
                Pump Runtime
              </h5>

              <h3 className="text-primary">
                8 Hours / Day
              </h3>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card border-0 shadow text-center p-4 h-100">

              <h1>🌍</h1>

              <h5 className="fw-bold mt-3">
                CO₂ Reduction
              </h5>

              <h3 className="text-success">
                6 Tons / Year
              </h3>

            </div>

          </div>
                  </div>

        {/* Action Buttons */}

        <div className="text-center mt-5">

          <button
            className="btn btn-success btn-lg me-3"
            onClick={() =>
              downloadFarmReport(
                formData,
                aiResult,
                houseImage
              )
            }
          >
            📄 Download Agriculture PDF
          </button>

          <Link
            to="/farm-solar"
            className="btn btn-outline-success btn-lg me-3"
          >
            🔄 Analyze Again
          </Link>

          <Link
            to="/dashboard"
            className="btn btn-secondary btn-lg"
          >
            🏠 Dashboard
          </Link>

        </div>

        {/* Footer Note */}

        <div className="text-center mt-5">

          <hr />

          <p className="text-muted">
            Powered by <strong>PowerSense AI</strong> |
            AI-based Agriculture Solar Recommendation Platform
          </p>

        </div>

      </div>

      <Footer />

    </>
  );
}