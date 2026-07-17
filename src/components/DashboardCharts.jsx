import {
  Bar,
  Doughnut,
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
);

export default function DashboardCharts({
  totalReports,
  homeReports,
  farmReports,
}) {
  if (totalReports === 0) {
    return (
      <div className="card border-0 shadow-lg mt-5">
        <div className="card-body text-center py-5">
          <h2>📊 Analytics</h2>

          <p className="text-muted mt-3">
            Generate your first solar report to view analytics.
          </p>

          <div
            className="display-1 mt-3"
            style={{ opacity: 0.4 }}
          >
            ☀️
          </div>
        </div>
      </div>
    );
  }

  const barData = {
    labels: ["Total", "Home", "Farm"],
    datasets: [
      {
        label: "Reports",
        data: [totalReports, homeReports, farmReports],
        backgroundColor: [
          "#198754",
          "#0d6efd",
          "#ffc107",
        ],
        borderRadius: 10,
      },
    ],
  };

  const doughnutData = {
    labels: ["Home", "Farm"],
    datasets: [
      {
        data: [homeReports, farmReports],
        backgroundColor: [
          "#198754",
          "#ffc107",
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",
      },
    },

    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="mt-5">

      <h2 className="fw-bold text-center mb-4">
        📊 Analytics Dashboard
      </h2>

      <div className="row g-4">

        <div className="col-lg-7">

          <div className="card border-0 shadow-lg p-4">

            <h5 className="fw-bold mb-3">
              Reports Overview
            </h5>

            <div style={{ height: 320 }}>
              <Bar
                data={barData}
                options={options}
              />
            </div>

          </div>

        </div>

        <div className="col-lg-5">

          <div className="card border-0 shadow-lg p-4">

            <h5 className="fw-bold mb-3">
              Home vs Farm
            </h5>

            <div style={{ height: 320 }}>
              <Doughnut
                data={doughnutData}
              />
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}