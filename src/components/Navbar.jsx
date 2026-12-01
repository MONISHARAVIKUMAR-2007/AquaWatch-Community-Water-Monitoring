import { Droplets, LayoutDashboard, Users, Brain, Truck } from "lucide-react";

export default function Navbar({ page, setPage }) {
  const links = [
    ["dashboard", "Dashboard", LayoutDashboard],
    ["resident", "Resident Portal", Users],
    ["prediction", "Prediction", Brain],
    ["deliveries", "Deliveries", Truck]
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <Droplets size={30} />
        <h2>AquaWatch</h2>
      </div>

      <p className="nav-label">MAIN MENU</p>

      {links.map(([id, label, Icon]) => (
        <button
          key={id}
          className={`nav-link ${page === id ? "active" : ""}`}
          onClick={() => setPage(id)}
        >
          <Icon size={19} />
          {label}
        </button>
      ))}

      <div className="sidebar-bottom">
        <Droplets size={20}/>
        <span>Every Drop Matters</span>
      </div>
    </aside>
  );
}