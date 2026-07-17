import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { SolarContext } from "../context/SolarContext";
import { generateFarmRecommendation } from "../services/farmGemini";

export default function FarmSolar() {
  const navigate = useNavigate();

  const {
    setFormData,
    setAiResult,
    setHouseImage,
  } = useContext(SolarContext);

  const [loading, setLoading] = useState(false);
  const [farmImage, setFarmImage] = useState(null);

  const [formData, setLocalFormData] = useState({
    farmerName: "",
    mobile: "",
    state: "",
    district: "",
    village: "",
    crop: "",
    farmArea: "",
    pumpHP: "",
    waterSource: "",
  });

  const handleChange = (e) => {
    setLocalFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAnalyze = async () => {
    try {
      setLoading(true);

      setFormData(formData);

      const result = await generateFarmRecommendation(
        formData,
        farmImage
      );

      setAiResult(result);

      navigate("/farm-result");
    } catch (err) {
      console.error(err);
      alert("Failed to generate AI Recommendation.");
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
              🌾 Agriculture Solar AI
            </h1>

            <p className="lead text-muted mt-3">
              AI-powered agriculture solar recommendation
              platform specially designed for Indian farmers.
            </p>

            <div className="mt-4">

              <span className="badge bg-success me-2 p-2">
                AI Powered
              </span>

              <span className="badge bg-primary me-2 p-2">
                PM-KUSUM
              </span>

              <span className="badge bg-warning text-dark p-2">
                Smart Farming
              </span>

            </div>

          </div>

          <div className="col-lg-6 text-center">

            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900"
              className="img-fluid rounded-4 shadow"
              alt="Farm"
            />

          </div>

        </div>

        {/* Feature Cards */}

        <div className="row text-center mb-5">
                    <div className="col-md-3 mb-4">
            <div className="card shadow border-0 h-100 p-4">
              <div className="display-4 mb-3">🤖</div>
              <h5 className="fw-bold">AI Analysis</h5>
              <p className="text-muted">
                Analyze your farm using Google Gemini AI.
              </p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card shadow border-0 h-100 p-4">
              <div className="display-4 mb-3">💰</div>
              <h5 className="fw-bold">Government Subsidy</h5>
              <p className="text-muted">
                Get PM-KUSUM subsidy estimation instantly.
              </p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card shadow border-0 h-100 p-4">
              <div className="display-4 mb-3">⚡</div>
              <h5 className="fw-bold">ROI Analysis</h5>
              <p className="text-muted">
                Calculate annual savings and payback period.
              </p>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card shadow border-0 h-100 p-4">
              <div className="display-4 mb-3">📄</div>
              <h5 className="fw-bold">PDF Report</h5>
              <p className="text-muted">
                Download a professional agriculture report.
              </p>
            </div>
          </div>

        </div>

        {/* Farmer Form */}

        <div className="card shadow-lg border-0 rounded-4">

          <div className="card-header bg-success text-white py-3">

            <h3 className="mb-0">
              👨‍🌾 Farmer Information
            </h3>

          </div>

          <div className="card-body p-5">

            <div className="row">

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">
                  Farmer Name
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Farmer Name"
                  name="farmerName"
                  value={formData.farmerName}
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
                  District
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Pune"
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                />
              </div>
                            <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">
                  Village
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter Village"
                  name="village"
                  value={formData.village}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">
                  Crop
                </label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Sugarcane / Wheat / Cotton"
                  name="crop"
                  value={formData.crop}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">
                  Farm Area (Acres)
                </label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="5"
                  name="farmArea"
                  value={formData.farmArea}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">
                  Pump HP
                </label>

                <input
                  type="number"
                  className="form-control"
                  placeholder="5 HP"
                  name="pumpHP"
                  value={formData.pumpHP}
                  onChange={handleChange}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">
                  Water Source
                </label>

                <select
                  className="form-select"
                  name="waterSource"
                  value={formData.waterSource}
                  onChange={handleChange}
                >
                  <option value="">Select Water Source</option>
                  <option>Borewell</option>
                  <option>Open Well</option>
                  <option>Canal</option>
                  <option>River</option>
                  <option>Dam</option>
                </select>
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-bold">
                  Irrigation Type
                </label>

                <select className="form-select">
                  <option>Drip Irrigation</option>
                  <option>Sprinkler</option>
                  <option>Flood Irrigation</option>
                  <option>Manual</option>
                </select>
              </div>

              <div className="col-12 mt-3">
                <div className="alert alert-success border-0 shadow-sm">
                  🌱 <strong>AI Tip:</strong> Upload a clear farm image for
                  more accurate solar and pump recommendations.
                </div>
              </div>
                            <div className="col-12 mb-4">

                <label className="form-label fw-bold">
                  📷 Upload Farm Photo
                </label>

                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      setFarmImage(file);
                      setHouseImage(file);
                    }
                  }}
                />

              </div>

              {farmImage && (

                <div className="col-12 mb-4">

                  <div className="card shadow border-0">

                    <div className="card-body text-center">

                      <img
                        src={URL.createObjectURL(farmImage)}
                        alt="Farm Preview"
                        className="img-fluid rounded"
                        style={{
                          maxHeight: "350px",
                          objectFit: "cover",
                        }}
                      />

                      <div className="mt-3">

                        <span className="badge bg-success fs-6">
                          ✅ Farm Photo Selected Successfully
                        </span>

                      </div>

                    </div>

                  </div>

                </div>

              )}

            </div>

            <hr className="my-4" />

            <div className="text-center">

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

                    AI is analyzing...
                  </>
                ) : (
                  <>
                    🤖 Analyze Farm with AI
                  </>
                )}
              </button>

            </div>

          </div>
                  </div>

        <div className="row mt-5">

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow h-100 text-center p-4">
              <h1>☀️</h1>
              <h5 className="fw-bold mt-3">
                Smart Solar Recommendation
              </h5>
              <p className="text-muted">
                AI recommends the best solar capacity
                based on your farm requirements.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow h-100 text-center p-4">
              <h1>🌱</h1>
              <h5 className="fw-bold mt-3">
                Sustainable Farming
              </h5>
              <p className="text-muted">
                Reduce electricity costs and promote
                eco-friendly agriculture.
              </p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card border-0 shadow h-100 text-center p-4">
              <h1>📈</h1>
              <h5 className="fw-bold mt-3">
                Better ROI
              </h5>
              <p className="text-muted">
                Know your annual savings, subsidy,
                and investment recovery period.
              </p>
            </div>
          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}