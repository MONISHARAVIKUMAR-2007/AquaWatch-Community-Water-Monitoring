
import { useState } from "react";
import { Truck } from "lucide-react";

export default function Deliveries({ deliveries, addDelivery }) {
  const [area, setArea] = useState("");
  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const submit = async (e) => {
    e.preventDefault();
    await addDelivery({
      area,
      quantity: Number(quantity),
      deliveryDate: date
    });
    setArea("");
    setQuantity("");
    alert("Delivery record saved!");
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Tanker Delivery Management</h1>
          <p>Record and monitor community water deliveries.</p>
        </div>
        <Truck size={32} color="#2588db"/>
      </div>

      <div className="panel">
        <h2>Add New Delivery</h2>
        <form onSubmit={submit}>
          <label>Delivery Location</label>
          <input value={area} onChange={e=>setArea(e.target.value)}
            placeholder="Enter village / area" required/>

          <label>Water Quantity (Litres)</label>
          <input type="number" min="1" value={quantity}
            onChange={e=>setQuantity(e.target.value)} required/>

          <label>Delivery Date</label>
          <input type="date" value={date}
            onChange={e=>setDate(e.target.value)} required/>

          <button className="primary-btn">Save Delivery</button>
        </form>
      </div>

      <div className="panel">
        <h2>Delivery History</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Location</th><th>Quantity (L)</th><th>Date</th></tr>
            </thead>
            <tbody>
              {deliveries.map(d => (
                <tr key={d.id}>
                  <td>{d.area}</td>
                  <td>{d.quantity.toLocaleString()}</td>
                  <td>{d.deliveryDate}</td>
                </tr>
              ))}
              {deliveries.length === 0 &&
                <tr><td colSpan="3">No delivery records yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
