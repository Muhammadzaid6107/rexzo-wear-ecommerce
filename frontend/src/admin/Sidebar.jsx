

export default function Sidebar({ setPage, onLogout, active }) {
  const MenuItem = ({ name, label }) => (
    <button
      className={active === name ? "menu-item active" : "menu-item"}
      onClick={() => setPage(name)}
    >
      {label}
    </button>
  );

  return (
    <div className="sidebar">
      <h2 className="logo">🛍 Admin Panel</h2>

      <div className="menu">
        <MenuItem name="dashboard" label="Dashboard" />
        <MenuItem name="products" label="Products" />
        <MenuItem name="add" label="Add Product" />
        <MenuItem name="orders" label="Orders" />
        <MenuItem name="customers" label="Customers" />
        <MenuItem name="settings" label="Settings" />
      </div>

      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
}
