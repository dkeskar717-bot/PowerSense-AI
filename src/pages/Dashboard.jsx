import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";

export default function Dashboard() {
  const { currentUser } = useAuth();

  const [stats, setStats] = useState({
    total: 0,
    home: 0,
    farm: 0,
    savings: 0,
    co2: 0,
  });

  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (currentUser) {
      loadDashboard();
    }
  }, [currentUser]);

  async function loadDashboard() {
    console.log("1. loadDashboard started");
    try {
      setLoading(true);
      console.log("2. currentUser:", currentUser);

      const q = query(
        collection(db, "solarReports"),
        where("userEmail", "==", currentUser.email)
      );

      const snapshot = await getDocs(q);

      const reports = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      let home = 0;
      let farm = 0;
      let savings = 0;
      let co2 = 0;

      reports.forEach((report) => {
        if (report.formData?.farmArea) {
          farm++;
        } else {
          home++;
        }

        savings += Number(
          report.aiResult?.annualSaving ||
            report.aiResult?.monthlySaving ||
            0
        );

        co2 +=
          parseFloat(report.aiResult?.carbonReduction || 0) || 0;
      });

      setStats({
        total: reports.length,
        home,
        farm,
        savings,
        co2,
      });

      setRecentReports(reports.slice(0, 5));
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />

        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "80vh" }}
        >
          <div className="text-center">
            <div
              className="spinner-border text-success"
              style={{ width: 70, height: 70 }}
            />

            <h3 className="mt-4">
              Loading Dashboard...
            </h3>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container-fluid px-4 py-4">

        {/* Hero */}

        <div
          className="rounded-4 shadow-lg text-white p-5 mb-5"
          style={{
            background:
              "linear-gradient(135deg,#0F2027,#203A43,#2C5364)",
          }}
        >
          <div className="row align-items-center">

            <div className="col-lg-8">

              <h1 className="display-4 fw-bold">
                ⚡ PowerSense AI
              </h1>

              <p className="lead mt-3">
                Smart Solar Recommendation Dashboard
              </p>

              <h4 className="mt-4">
                👋 Welcome,
              </h4>

              <h3 className="fw-bold">
                {currentUser?.email}
              </h3>

              <p className="mt-3">
                Track your reports, savings,
                recommendations and solar analytics
                from one dashboard.
              </p>

            </div>

            <div className="col-lg-4 text-center">

              <div
                className="bg-white rounded-circle d-inline-flex
                align-items-center justify-content-center shadow"
                style={{
                  width: 190,
                  height: 190,
                  fontSize: 90,
                }}
              >
                ☀️
              </div>

            </div>

          </div>
        </div>

        {/* KPI Cards */}

        <div className="row g-4">

          <div className="col-lg-3">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h1>📄</h1>

              <h2 className="fw-bold text-success">
                {stats.total}
              </h2>

              <p>Total Reports</p>

            </div>
          </div>

          <div className="col-lg-3">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h1>🏠</h1>

              <h2 className="fw-bold text-primary">
                {stats.home}
              </h2>

              <p>Home Reports</p>

            </div>
          </div>

          <div className="col-lg-3">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h1>🌾</h1>

              <h2 className="fw-bold text-warning">
                {stats.farm}
              </h2>

              <p>Farm Reports</p>

            </div>
          </div>

          <div className="col-lg-3">
            <div className="card border-0 shadow-lg h-100 text-center p-4">

              <h1>💰</h1>

              <h2 className="fw-bold text-success">
                ₹{stats.savings.toLocaleString()}
              </h2>

              <p>Total Savings</p>

            </div>
          </div>

        </div>

                {/* Analytics Cards */}

        <div className="row g-4 mt-2">

          <div className="col-lg-4">
            <div
              className="card border-0 shadow-lg h-100 text-white"
              style={{
                background:
                  "linear-gradient(135deg,#198754,#20c997)",
              }}
            >
              <div className="card-body text-center p-4">

                <h1 style={{ fontSize: "60px" }}>🌍</h1>

                <h2 className="fw-bold">
                  {stats.co2.toFixed(2)}
                </h2>

                <p className="mb-0">
                  Tons of CO₂ Reduced
                </p>

              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div
              className="card border-0 shadow-lg h-100 text-white"
              style={{
                background:
                  "linear-gradient(135deg,#0d6efd,#4dabf7)",
              }}
            >
              <div className="card-body text-center p-4">

                <h1 style={{ fontSize: "60px" }}>⚡</h1>

                <h2 className="fw-bold">
                  {stats.total * 5}
                </h2>

                <p className="mb-0">
                  Estimated kW Installed
                </p>

              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div
              className="card border-0 shadow-lg h-100 text-white"
              style={{
                background:
                  "linear-gradient(135deg,#fd7e14,#ffc107)",
              }}
            >
              <div className="card-body text-center p-4">

                <h1 style={{ fontSize: "60px" }}>🤖</h1>

                <h2 className="fw-bold">
                  {recentReports.length}
                </h2>

                <p className="mb-0">
                  Recent AI Reports
                </p>

              </div>
            </div>
          </div>

        </div>

        {/* Recent Reports */}

        <div className="card border-0 shadow-lg mt-5">

          <div className="card-header bg-dark text-white py-3">

            <h4 className="mb-0">
              📜 Recent Reports
            </h4>

          </div>

          <div className="card-body">

            {recentReports.length === 0 ? (

              <div className="text-center py-5">

                <h3>No Reports Found</h3>

                <p className="text-muted">
                  Generate your first solar recommendation.
                </p>

              </div>

            ) : (

              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead className="table-success">

                    <tr>

                      <th>Owner</th>

                      <th>Project</th>

                      <th>Recommendation</th>

                      <th>Saving</th>

                    </tr>

                  </thead>

                  <tbody>

                    {recentReports.map((report) => (

                      <tr key={report.id}>

                        <td>
                          {report.formData?.ownerName ||
                            report.formData?.farmerName ||
                            "-"}
                        </td>

                        <td>

                          {report.formData?.farmArea
                            ? "🌾 Agriculture"
                            : "🏠 Home"}

                        </td>

                        <td>

                          {report.aiResult?.recommendedSolar ||
                            "N/A"}

                        </td>

                        <td className="text-success fw-bold">

                          ₹
                          {(
                            report.aiResult?.annualSaving ||
                            report.aiResult?.monthlySaving ||
                            0
                          ).toLocaleString()}

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        </div>

        {/* Quick Actions */}

        <div className="row mt-5 g-4">

          <div className="col-md-3">

            <Link
              to="/home-solar"
              className="btn btn-success w-100 py-4 fs-5"
            >
              ☀️ Home Solar
            </Link>

          </div>

          <div className="col-md-3">

            <Link
              to="/farm-solar"
              className="btn btn-warning w-100 py-4 fs-5"
            >
              🌾 Farm Solar
            </Link>

          </div>

          <div className="col-md-3">

            <Link
              to="/report-history"
              className="btn btn-primary w-100 py-4 fs-5"
            >
              📄 Report History
            </Link>

          </div>

          <div className="col-md-3">

            <Link
              to="/"
              className="btn btn-dark w-100 py-4 fs-5"
            >
              🏠 Home
            </Link>

          </div>

        </div>

                {/* Premium Footer Banner */}

        <div
          className="rounded-4 shadow-lg text-white text-center p-5 mt-5"
          style={{
            background:
              "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
          }}
        >
          <h2 className="fw-bold mb-3">
            ⚡ PowerSense AI
          </h2>

          <p className="lead">
            AI Powered Solar Recommendation Platform
          </p>

          <div className="row mt-4">

            <div className="col-md-3 mb-3">

              <div className="bg-white bg-opacity-10 rounded-4 p-3">

                <h3>🤖</h3>

                <h5>Gemini AI</h5>

              </div>

            </div>

            <div className="col-md-3 mb-3">

              <div className="bg-white bg-opacity-10 rounded-4 p-3">

                <h3>📄</h3>

                <h5>OCR Bill Scan</h5>

              </div>

            </div>

            <div className="col-md-3 mb-3">

              <div className="bg-white bg-opacity-10 rounded-4 p-3">

                <h3>🔥</h3>

                <h5>Firebase</h5>

              </div>

            </div>

            <div className="col-md-3 mb-3">

              <div className="bg-white bg-opacity-10 rounded-4 p-3">

                <h3>☀️</h3>

                <h5>Solar Analytics</h5>

              </div>

            </div>

          </div>

          <hr className="border-light my-4" />

          <div className="d-flex justify-content-center flex-wrap gap-2">

            <span className="badge bg-success p-2">
              React
            </span>

            <span className="badge bg-primary p-2">
              Firebase
            </span>

            <span className="badge bg-warning text-dark p-2">
              Gemini AI
            </span>

            <span className="badge bg-danger p-2">
              OCR
            </span>

            <span className="badge bg-info text-dark p-2">
              Bootstrap
            </span>

          </div>

          <p className="mt-4 mb-0 text-white-50">
            © 2026 PowerSense AI • Smart Solar Recommendation System
          </p>

        </div>

      </div>

      <Footer />

    </>
  );
}