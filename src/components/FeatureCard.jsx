export default function FeatureCard({ title, description }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow h-100">
        <div className="card-body text-center">
          <h4>{title}</h4>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}