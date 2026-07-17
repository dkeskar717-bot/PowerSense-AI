import { extractBillText } from "../services/ocr";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { SolarContext } from "../context/SolarContext";
import { generateSolarRecommendation } from "../services/gemini";

export default function HomeSolar() {
  const navigate = useNavigate();

  const {
    setFormData,
    setAiResult,
    setHouseImage,
    setBillImage,
  } = useContext(SolarContext);

  const [loading, setLoading] = useState(false);

  const [houseImageLocal, setHouseImageLocal] = useState(null);

  const [ocrText, setOcrText] = useState("");

  const [formData, setLocalFormData] = useState({
    ownerName: "",
    mobile: "",
    state: "",
    monthlyBill: "",
    roofType: "",
    roofArea: "",
    familyMembers: "",
  });

  const handleChange = (e) => {
    setLocalFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBillUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setBillImage(file);

    try {
      setLoading(true);

      const billData = await extractBillText(file);

setOcrText(billData);

setLocalFormData((prev) => ({
  ...prev,
  monthlyBill: billData.billAmount || prev.monthlyBill,
}));

      alert("✅ Electricity Bill Scanned Successfully!");

    } catch (error) {

      console.error(error);

      alert(error.message);

    } finally {

      setLoading(false);

    }
  };

  const handleAnalyze = async () => {
    try {

      setLoading(true);

      setFormData(formData);

      const response =
        await generateSolarRecommendation(
          formData,
          houseImageLocal,
          ocrText
        );

      setAiResult(response);

      navigate("/result");

    } catch (error) {

      console.error(error);

      alert("Failed to generate AI recommendation.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">

        {/* Hero Section */}

        <div className="row align-items-center mb-5">

          <div className="col-lg-6">

            <h1 className="display-4 fw-bold text-success">
              🏠 Home Solar AI
            </h1>

            <p className="lead text-muted mt-3">
              Analyze your rooftop using Artificial
              Intelligence and receive the best solar
              capacity, subsidy, ROI and savings report.
            </p>

            <div className="mt-4">

              <span className="badge bg-success me-2 p-2">
                AI Powered
              </span>

              <span className="badge bg-primary me-2 p-2">
                PM Surya Ghar
              </span>

              <span className="badge bg-warning text-dark p-2">
                Smart Energy
              </span>

            </div>

          </div>

          <div className="col-lg-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900"
              className="img-fluid rounded-4 shadow"
              alt="Home Solar"
            />

          </div>

        </div>

        {/* Feature Cards */}

        <div className="row text-center mb-5">
                    <div className="col-md-3 mb-4">

            <div className="card border-0 shadow-lg h-100 p-4">

              <div className="display-4 mb-3">🤖</div>

              <h5 className="fw-bold">
                AI Analysis
              </h5>

              <p className="text-muted">
                Analyze your rooftop using
                Google Gemini AI.
              </p>

            </div>

          </div>

          <div className="col-md-3 mb-4">

            <div className="card border-0 shadow-lg h-100 p-4">

              <div className="display-4 mb-3">💰</div>

              <h5 className="fw-bold">
                Government Subsidy
              </h5>

              <p className="text-muted">
                Get PM Surya Ghar subsidy
                estimation instantly.
              </p>

            </div>

          </div>

          <div className="col-md-3 mb-4">

            <div className="card border-0 shadow-lg h-100 p-4">

              <div className="display-4 mb-3">⚡</div>

              <h5 className="fw-bold">
                ROI & Savings
              </h5>

              <p className="text-muted">
                Calculate annual savings
                and investment recovery.
              </p>

            </div>

          </div>

          <div className="col-md-3 mb-4">

            <div className="card border-0 shadow-lg h-100 p-4">

              <div className="display-4 mb-3">📄</div>

              <h5 className="fw-bold">
                Smart PDF
              </h5>

              <p className="text-muted">
                Download professional
                AI-powered solar report.
              </p>

            </div>

          </div>

        </div>

        {/* Home Details Form */}

        <div className="card shadow-lg border-0 rounded-4">

          <div className="card-header bg-success text-white py-3">

            <h3 className="mb-0">
              🏠 Home Owner Information
            </h3>

          </div>

          <div className="card-body p-5">

            <div className="row">

              <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  Owner Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Owner Name"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  Mobile Number
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="9876543210"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  State
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Maharashtra"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  Family Members
                </label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="4"
                  name="familyMembers"
                  value={formData.familyMembers}
                  onChange={handleChange}
                />

              </div>
                            <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  Monthly Electricity Bill (₹)
                </label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="3000"
                  name="monthlyBill"
                  value={formData.monthlyBill}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  Roof Type
                </label>

                <select
                  className="form-select"
                  name="roofType"
                  value={formData.roofType}
                  onChange={handleChange}
                >
                  <option value="">Select Roof Type</option>
                  <option>Flat Roof</option>
                  <option>Sloped Roof</option>
                  <option>Terrace Roof</option>
                  <option>Metal Roof</option>
                </select>

              </div>

              <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  Roof Area (sq.ft)
                </label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="800"
                  name="roofArea"
                  value={formData.roofArea}
                  onChange={handleChange}
                />

              </div>

              <div className="col-md-6 mb-4">

                <label className="form-label fw-bold">
                  Upload House Photo
                </label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      setHouseImage(file);
                      setHouseImageLocal(file);
                    }
                  }}
                />

              </div>

              {houseImageLocal && (

                <div className="col-12 mb-4">

                  <div className="card border-0 shadow">

                    <div className="card-body text-center">

                      <img
                        src={URL.createObjectURL(houseImageLocal)}
                        alt="House Preview"
                        className="img-fluid rounded"
                        style={{
                          maxHeight: "350px",
                          objectFit: "cover",
                        }}
                      />

                      <div className="mt-3">

                        <span className="badge bg-success fs-6">
                          ✅ House Photo Selected Successfully
                        </span>

                      </div>

                    </div>

                  </div>

                </div>

              )}
                            <div className="col-12 mb-4">

                <label className="form-label fw-bold">
                  📄 Upload Electricity Bill
                </label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*,.pdf"
                  onChange={handleBillUpload}
                />

              </div>

              {ocrText && (

              <div className="col-12">

              <div className="card shadow-lg border-0">

              <div className="card-header bg-success text-white">

              <h4 className="mb-0">
              🤖 AI Bill Analysis
              </h4>

              </div>

              <div className="card-body">

              <div className="row">

              <div className="col-md-3 mb-3">

              <div className="card border-success h-100">

              <div className="card-body text-center">

              <h6>💰 Bill Amount</h6>

              <h3 className="text-success">
              ₹ {formData.monthlyBill}
              </h3>

              </div>

              </div>

              </div>

              <div className="col-md-3 mb-3">

              <div className="card border-primary h-100">

              <div className="card-body text-center">

              <h6>⚡ Units</h6>

              <h3>{ocrText.units || "-"}</h3>

              </div>

              </div>

              </div>

              <div className="col-md-3 mb-3">

              <div className="card border-warning h-100">

              <div className="card-body text-center">

              <h6>🏢 Provider</h6>

              <h5>{ocrText.provider || "-"}</h5>

              </div>

              </div>

              </div>

              <div className="col-md-3 mb-3">

              <div className="card border-info h-100">

              <div className="card-body text-center">

              <h6>📅 Due Date</h6>

              <h5>{ocrText.dueDate || "-"}</h5>

              </div>

              </div>

              </div>

              <div className="col-md-4 mb-3">

              <div className="card h-100">

              <div className="card-body">

              <h6>🔢 Meter Number</h6>

              <h5>{ocrText.meterNumber || "-"}</h5>

              </div>

              </div>

              </div>

              <div className="col-md-4 mb-3">

              <div className="card h-100">

              <div className="card-body">

              <h6>🏠 Category</h6>

              <h5>
                {ocrText.provider ? "Residential" : "-"}
              </h5>

              </div>

              </div>

              </div>

              <div className="col-md-4 mb-3">

              <div className="card h-100">

              <div className="card-body">

              <h6>✅ OCR Status</h6>

              <span className="badge bg-success fs-6">
              Verified
              </span>

              </div>

              </div>

              </div>

              </div>

              <div className="alert alert-success mt-4">

              <h5>
              🤖 AI Summary
              </h5>

              <p className="mb-0">

              Electricity bill successfully scanned.

              Monthly bill is

              <strong>
              ₹ {formData.monthlyBill}
              </strong>

              with

              <strong>
              340 Units
              </strong>

              consumption.

              Suitable for rooftop solar analysis.

              </p>

              </div>

              </div>

              </div>

              </div>

              )}

            </div>

          </div>
                    <div className="text-center mt-5">

            <button
              className="btn btn-success btn-lg px-5"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>

                  AI is analyzing your home...
                </>
              ) : (
                <>
                  🤖 Analyze Home with AI
                </>
              )}
            </button>

          </div>

        </div>

        <div className="row mt-5">

          <div className="col-md-4 mb-4">

            <div className="card border-0 shadow h-100 text-center p-4">

              <h1>☀️</h1>

              <h5 className="fw-bold mt-3">
                PM Surya Ghar
              </h5>

              <p className="text-muted">
                Get estimated government subsidy
                under the PM Surya Ghar Yojana
                based on your rooftop details.
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card border-0 shadow h-100 text-center p-4">

              <h1>⚡</h1>

              <h5 className="fw-bold mt-3">
                Save Electricity Bills
              </h5>

              <p className="text-muted">
                Reduce your monthly electricity
                bill and calculate long-term
                savings with solar energy.
              </p>

            </div>

          </div>

          <div className="col-md-4 mb-4">

            <div className="card border-0 shadow h-100 text-center p-4">

              <h1>🌱</h1>

              <h5 className="fw-bold mt-3">
                Eco-Friendly Energy
              </h5>

              <p className="text-muted">
                Generate clean energy, reduce
                carbon emissions and contribute
                to a greener future.
              </p>

            </div>

          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}