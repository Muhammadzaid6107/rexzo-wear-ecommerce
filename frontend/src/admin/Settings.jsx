
import { useState } from "react";

export default function Settings() {
  const [storeName, setStoreName] = useState("My Ecommerce");
  const [email, setEmail] = useState("admin@gmail.com");
  const [currency, setCurrency] = useState("USD");

  return (
    <div className="settings-page">
      <h1>Settings</h1>

      <div className="settings-card">

        {/* Profile Section */}
        <div className="settings-section">
          <h2>Admin Profile</h2>

          <label>Admin Email</label>
          <input
            type="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />
        </div>

        {/* Store Section */}
        <div className="settings-section">
          <h2>Store Settings</h2>

          <label>Store Name</label>
          <input
            type="text"
            value={storeName}
            onChange={(e)=>setStoreName(e.target.value)}
          />

          <label>Currency</label>
          <select
            value={currency}
            onChange={(e)=>setCurrency(e.target.value)}
          >
            <option>USD</option>
            <option>PKR</option>
            <option>EUR</option>
          </select>
        </div>

        <button className="save-settings">Save Changes</button>

      </div>
    </div>
  );
}
