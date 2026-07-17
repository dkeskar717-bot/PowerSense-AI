import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { downloadSolarReport } from "../services/pdf";

export default function ReportHistory() {
  const { currentUser } = useAuth();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filteredReports, setFilteredReports] = useState([]);

  const loadReports = async () => {
    try {
      if (!currentUser) return;

      const q = query(
        collection(db, "solarReports"),
        where("userEmail", "==", currentUser.email),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(q);

      const data = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setReports(data);
      setFilteredReports(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteReport = async (id) => {
    if (!window.confirm("Delete this report?")) return;

    try {
      await deleteDoc(doc(db, "solarReports", id));
      loadReports();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadReports();
  }, [currentUser]);
  useEffect(() => {
  const filtered = reports.filter((report) =>
    report.formData?.ownerName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  setFilteredReports(filtered);
}, [search, reports]);

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="container py-5 text-center">
          <h3>Loading Reports...</h3>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="card border-0 shadow-lg bg-success text-white mb-5">

  <div className="card-body p-5">

    <h1 className="fw-bold">
      📜 Report History
    </h1>

    <p className="mb-4">
      View, search, download and manage all your AI generated reports.
    </p>

    <div className="row align-items-center">

      <div className="col-md-6">

        <input
          type="text"
          className="form-control"
          placeholder="🔍 Search by Owner Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="col-md-6 text-md-end mt-3 mt-md-0">

        <h4 className="mb-0">
          Total Reports
          <span className="badge bg-light text-success ms-2">
            {filteredReports.length}
          </span>
        </h4>

      </div>

    </div>

  </div>

</div>

        {reports.length === 0 ? (
          <div className="alert alert-warning">
            No Reports Found
          </div>
        ) : (
          <div className="row">            
          {filteredReports.map((report) => (
              <div className="col-md-6 mb-4" key={report.id}>
                <div className="card shadow-lg border-0 h-100 report-card">

                  <div className="card-header bg-success text-white">

                      <div className="d-flex justify-content-between align-items-center">

                        <h5 className="mb-0">
                          ☀️ {report.aiResult?.recommendedSolar || "-"}
                        </h5>

                        <span className="badge bg-light text-success">
                          Completed
                        </span>

                      </div>

                      <small>

                        📅 {report.createdAt?.toDate
                          ? report.createdAt.toDate().toLocaleDateString()
                          : "No Date"}

                      </small>

                    </div>
                  <div className="card-body">

                    <p>
                      <strong>👤 Owner Name:</strong>{" "}
                      {report.formData?.ownerName || "-"}
                    </p>

                    <p>
                      <strong>📍 State:</strong>{" "}
                      {report.formData?.state || "-"}
                    </p>

                    <p>
                      <strong>💰 Monthly Bill:</strong>{" "}
                      ₹ {report.formData?.monthlyBill || "-"}
                    </p>

                    <p>
                      <strong>🔋 Solar Panels:</strong>{" "}
                      {report.aiResult?.panels || "-"}
                    </p>

                    <p>
                      <strong>💵 Estimated Cost:</strong>{" "}
                      {report.aiResult?.estimatedCost || "-"}
                    </p>

                    <p>
                      <strong>🏛️ Government Subsidy:</strong>{" "}
                      {report.aiResult?.governmentSubsidy || "-"}
                    </p>

                    <p>
                      <strong>⚡ Monthly Saving:</strong>{" "}
                      {report.aiResult?.monthlySaving || "-"}
                    </p>

                    <p>
                      <strong>📈 ROI:</strong>{" "}
                      {report.aiResult?.roi || "-"}
                    </p>

                    <div className="d-grid gap-2 mt-4">

                      <button
                        className="btn btn-success"
                        onClick={() =>
                          downloadSolarReport(
                            report.formData,
                            report.aiResult
                          )
                        }
                      >
                        📄 Download PDF
                      </button>

                      <button
                        className="btn btn-outline-danger"
                        onClick={() => deleteReport(report.id)}
                      >
                        🗑 Delete Report
                      </button>

                    </div>

                  </div>

                </div>
              </div>
            ))}          </div>
        )}

        <div className="text-center mt-5">

          <Link
            to="/dashboard"
            className="btn btn-secondary me-3"
          >
            ⬅ Back to Dashboard
          </Link>

          <Link
            to="/home-solar"
            className="btn btn-success"
          >
            ➕ New Analysis
          </Link>

        </div>

      </div>

      <Footer />
    </>
  );
}