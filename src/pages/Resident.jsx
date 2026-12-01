
import { useState } from "react";
import { Droplets, MessageSquare } from "lucide-react";

export default function Resident({ addReport, addComplaint }) {
  const [area, setArea] = useState("");
  const [status, setStatus] = useState("Available");
  const [remarks, setRemarks] = useState("");
  const [complaint, setComplaint] = useState("");
  const [complaintArea, setComplaintArea] = useState("");

  const submitReport = async (e) => {
    e.preventDefault();
    await addReport({ area, status, remarks });
    setArea("");
    setRemarks("");
    alert("Water report submitted successfully!");
  };

  const submitComplaint = async (e) => {
    e.preventDefault();
    await addComplaint({
      area: complaintArea,
      description: complaint
    });
    setComplaint("");
    setComplaintArea("");
    alert("Complaint submitted successfully!");
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Resident Portal</h1>
          <p>Help your community monitor water availability.</p>
        </div>
      </div>

      <div className="content-grid">
        <div className="panel">
          <Droplets size={30} color="#2588db"/>
          <h2>Report Water Availability</h2>
          <p>Submit your current water supply status.</p>

          <form onSubmit={submitReport}>
            <label>Village / Area</label>
            <input value={area} onChange={e=>setArea(e.target.value)}
              placeholder="Enter your area" required/>

            <label>Water Availability</label>
            <select value={status} onChange={e=>setStatus(e.target.value)}>
              <option>Available</option>
              <option>Low</option>
              <option>Unavailable</option>
            </select>

            <label>Additional Remarks</label>
            <textarea value={remarks} onChange={e=>setRemarks(e.target.value)}
              placeholder="Describe the water situation"/>

            <button className="primary-btn">Submit Water Report</button>
          </form>
        </div>

        <div className="panel">
          <MessageSquare size={30} color="#2588db"/>
          <h2>Report a Shortage</h2>
          <p>Inform administrators about water supply problems.</p>

          <form onSubmit={submitComplaint}>
            <label>Village / Area</label>
            <input value={complaintArea}
              onChange={e=>setComplaintArea(e.target.value)}
              placeholder="Enter affected area" required/>

            <label>Complaint Details</label>
            <textarea value={complaint}
              onChange={e=>setComplaint(e.target.value)}
              placeholder="Describe the issue" required/>

            <button className="primary-btn">Submit Complaint</button>
          </form>
        </div>
      </div>
    </div>
  );
}
