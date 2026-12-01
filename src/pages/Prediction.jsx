
import { useMemo } from "react";
import { Brain, AlertTriangle } from "lucide-react";

export default function Prediction({ reports }) {
  const predictions = useMemo(() => {
    const areas = [...new Set(reports.map(r => r.area))];

    return areas.map(area => {
      const recent = reports
        .filter(r => r.area === area)
        .slice(0, 5);

      const scores = {
        Available: 0,
        Low: 2,
        Unavailable: 3
      };

      const average = recent.reduce(
        (sum, r) => sum + (scores[r.status] ?? 0), 0
      ) / recent.length;

      return {
        area,
        count: recent.length,
        average,
        risk: average >= 2 ? "High" :
              average >= 1 ? "Medium" : "Low"
      };
    });
  }, [reports]);

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Shortage Prediction</h1>
          <p>Estimate shortage risk using recent community reports.</p>
        </div>
        <Brain size={32} color="#2588db"/>
      </div>

      <div className="notice">
        <AlertTriangle size={20}/>
        This is a rule-based risk estimate, not a guaranteed forecast.
      </div>

      <div className="panel">
        <h2>Area-wise Risk Analysis</h2>

        {predictions.map(p => (
          <div className="prediction-row" key={p.area}>
            <div>
              <h3>{p.area}</h3>
              <p>{p.count} recent reports · Average score: {p.average.toFixed(2)}</p>
            </div>
            <span className={`status ${p.risk.toLowerCase()}`}>
              {p.risk} Risk
            </span>
          </div>
        ))}

        {predictions.length === 0 &&
          <p>No data available. Submit community reports first.</p>}
      </div>
    </div>
  );
}
