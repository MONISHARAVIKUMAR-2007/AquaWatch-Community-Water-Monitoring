
import { useEffect, useState } from "react";
import {
  collection, addDoc, onSnapshot, query, orderBy, limit
} from "firebase/firestore";
import { db } from "./firebase";

import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Resident from "./pages/Resident";
import Prediction from "./pages/Prediction";
import Deliveries from "./pages/Deliveries";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [reports, setReports] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubReports = onSnapshot(
      query(collection(db, "waterReports"), orderBy("timestamp", "desc"), limit(200)),
      snap => setReports(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      err => setError(err.message)
    );

    const unsubComplaints = onSnapshot(
      query(collection(db, "complaints"), orderBy("timestamp", "desc"), limit(200)),
      snap => setComplaints(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      err => setError(err.message)
    );

    const unsubDeliveries = onSnapshot(
      query(collection(db, "deliveries"), orderBy("timestamp", "desc"), limit(200)),
      snap => setDeliveries(snap.docs.map(d => ({ id: d.id, ...d.data() }))),
      err => setError(err.message)
    );

    return () => {
      unsubReports();
      unsubComplaints();
      unsubDeliveries();
    };
  }, []);

  const addReport = data =>
    addDoc(collection(db, "waterReports"), {
      ...data, timestamp: new Date()
    });

  const addComplaint = data =>
    addDoc(collection(db, "complaints"), {
      ...data, timestamp: new Date()
    });

  const addDelivery = data =>
    addDoc(collection(db, "deliveries"), {
      ...data, timestamp: new Date()
    });

  return (
    <div className="app-layout">
      <Navbar page={page} setPage={setPage}/>

      <main className="main-content">
        {error && <div className="notice">Database error: {error}</div>}

        {page === "dashboard" &&
          <Dashboard reports={reports} complaints={complaints}
            deliveries={deliveries}/>}

        {page === "resident" &&
          <Resident addReport={addReport} addComplaint={addComplaint}/>}

        {page === "prediction" &&
          <Prediction reports={reports}/>}

        {page === "deliveries" &&
          <Deliveries deliveries={deliveries} addDelivery={addDelivery}/>}
      </main>
    </div>
  );
}
