
export default function StatCard({ title, value, icon, color, subtitle }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <span className="stat-icon" style={{ background: color }}>
          {icon}
        </span>
      </div>
      <h2>{value}</h2>
      <p>{subtitle}</p>
    </div>
  );
}
