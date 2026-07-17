import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark shadow sticky-top"
      style={{
        background:
          "linear-gradient(90deg,#0f2027,#203a43,#2c5364)",
      }}
    >
      <div className="container">

        <Link
          className="navbar-brand fw-bold fs-3"
          style={{ letterSpacing: "1px" }}
          to="/dashboard"
        >
          ⚡ PowerSense AI
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbar"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link
                className="nav-link fw-semibold"
                to="/dashboard"
              >
                🏠 Dashboard
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link fw-semibold"
                to="/home-solar"
              >
                ☀️ Home Solar
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link fw-semibold"
                to="/farm-solar"
              >
                🌾 Agriculture
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link fw-semibold"
                to="/report-history"
              >
                📜 Home History
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link fw-semibold"
                to="/farm-history"
              >
                🌱 Farm History
              </Link>
            </li>

            {currentUser ? (
              <>
                <li className="nav-item ms-lg-3">

                  <span
                    className="badge p-2"
                    style={{
                      background: "#ffffff",
                      color: "#198754",
                      fontSize: "13px",
                    }}
                  >
                    👤 {currentUser.email}
                  </span>

                </li>

                <li className="nav-item ms-lg-3">

                  <button
                    className="btn btn-danger btn-sm px-3 fw-bold"
                    onClick={handleLogout}
                  >
                    🚪 Logout
                  </button>

                </li>
              </>
            ) : (
              <>
                <li className="nav-item ms-lg-3">

                  <Link
                    to="/login"
                    className="btn btn-light btn-sm me-2"
                  >
                    Login
                  </Link>

                </li>

                <li className="nav-item">

                  <Link
                    to="/signup"
                    className="btn btn-warning btn-sm"
                  >
                    Sign Up
                  </Link>

                </li>
              </>
            )}

          </ul>
        </div>

      </div>
    </nav>
  );
}