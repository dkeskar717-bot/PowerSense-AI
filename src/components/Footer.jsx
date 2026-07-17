export default function Footer() {
  return (
    <footer
      className="text-white mt-5"
      style={{
        background: "linear-gradient(90deg,#0f2027,#203a43,#2c5364)",
      }}
    >
      <div className="container py-4">

        <div className="row align-items-center">

          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">

            <h4 className="fw-bold mb-2">
              ⚡ PowerSense AI
            </h4>

            <p className="mb-0 text-light">
              AI-powered Solar Recommendation System using
              <strong> Gemini AI</strong>, <strong>Firebase</strong> &
              <strong> OCR</strong>.
            </p>

          </div>

          <div className="col-md-6 text-center text-md-end">

            <p className="mb-1">
              👨‍💻 Developed by <strong>Vivek Keskar</strong>
            </p>

            <small className="text-light">
              © 2026 PowerSense AI | All Rights Reserved
            </small>

          </div>

        </div>

        <hr className="border-light opacity-50 my-3" />

        <div className="text-center">

          <span className="badge bg-success me-2">
            React
          </span>

          <span className="badge bg-primary me-2">
            Firebase
          </span>

          <span className="badge bg-warning text-dark me-2">
            Gemini AI
          </span>

          <span className="badge bg-info text-dark">
            OCR
          </span>

        </div>

      </div>
    </footer>
  );
}