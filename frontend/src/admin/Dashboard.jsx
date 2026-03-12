

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back 👋 Here is your store overview</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <h3>$12,430</h3>
          <p>Total Sales</p>
        </div>

        <div className="stat-card">
          <h3>320</h3>
          <p>Total Orders</p>
        </div>

        <div className="stat-card">
          <h3>210</h3>
          <p>Customers</p>
        </div>

        <div className="stat-card">
          <h3>58</h3>
          <p>Products</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="chart-card">
        <h2>Sales Analytics</h2>
        <div className="chart-placeholder">
          📊 Chart will be connected here later
        </div>
      </div>
    </div>
  );
}
