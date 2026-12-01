
import {
  Droplets, AlertTriangle, MessageSquare, Truck
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer
} from "recharts";
import StatCard from "../components/StatCard";

export default function Dashboard({
  reports, complaints, deliveries
}) {
  const available = reports.filter(r => r.status === "Available").length;
  const low = reports.filter(r => r.status === "Low").length;
  const unavailable = reports.filter(r => r.status === "Unavailable").length;

  const chartData = [
    { name: "Available", count: available },
    { name: "Low", count: low },
    { name: "Unavailable", count: unavailable }
  ];

  const locations = [...new Set(reports.map(r => r.area))];

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Community Dashboard</h1>
          <p>Monitor water supply across communities.</p>
        </div>
        <span className="live-tag">● Live Monitoring</span>
      </div>

      <div className="stats-grid">
        <StatCard title="Total Reports" value={reports.length}
          icon={<Droplets />} color="#dbeafe" subtitle="Community submissions"/>
        <StatCard title="Low Supply" value={low}
          icon={<AlertTriangle />} color="#fef3c7" subtitle="Needs attention"/>
        <StatCard title="Complaints" value={complaints.length}
          icon={<MessageSquare />} color="#fee2e2" subtitle="Submitted complaints"/>
        <StatCard title="Deliveries" value={deliveries.length}
          icon={<Truck />} color="#dcfce7" subtitle="Recorded deliveries"/>
      </div>

      <div className="content-grid">
        <div className="panel">
          <h3>Water Availability Overview</h3>
          <div className="chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name"/>
                <YAxis allowDecimals={false}/>
                <Tooltip/>
                <Bar dataKey="count" fill="#2588db" radius={[6,6,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <h3>Community Summary</h3>
          <div className="summary-row">
            <span>Available</span><b>{available}</b>
          </div>
          <div className="summary-row">
            <span>Low supply</span><b>{low}</b>
          </div>
          <div className="summary-row">
            <span>Unavailable</span><b>{unavailable}</b>
          </div>
          <div className="summary-row">
            <span>Locations monitored</span><b>{locations.length}</b>
          </div>
        </div>
      </div>

      <div className="panel">
        <h3>Recent Water Reports</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Area</th><th>Status</th><th>Remarks</th><th>Date</th></tr>
            </thead>
            <tbody>
              {reports.slice(0, 8).map(r => (
                <tr key={r.id}>
                  <td>{r.area}</td>
                  <td><span className={`status ${r.status.toLowerCase()}`}>{r.status}</span></td>
                  <td>{r.remarks || "—"}</td>
                  <td>{r.timestamp?.toDate ? r.timestamp.toDate().toLocaleDateString() : "Sample data"}</td>
                </tr>
              ))}
              {reports.length === 0 && <tr><td colSpan="4">No reports yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
