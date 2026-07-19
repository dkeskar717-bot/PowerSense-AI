import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import HomeSolar from "./pages/HomeSolar";
import FarmSolar from "./pages/FarmSolar";
import Result from "./pages/Result";
import FarmResult from "./pages/FarmResult";
import FarmHistory from "./pages/FarmHistory";
import ReportHistory from "./pages/ReportHistory";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/home-solar"
          element={
            <ProtectedRoute>
              <HomeSolar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farm-solar"
          element={
            <ProtectedRoute>
              <FarmSolar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/result"
          element={
            <ProtectedRoute>
              <Result />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farm-result"
          element={
            <ProtectedRoute>
              <FarmResult />
            </ProtectedRoute>
          }
        />

        <Route
          path="/farm-history"
          element={
            <ProtectedRoute>
              <FarmHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/report-history"
          element={
            <ProtectedRoute>
              <ReportHistory />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;