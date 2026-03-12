import { useState, useEffect } from "react";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Products from "./Products";
import ProductForm from "./ProductForm";
import Orders from "./Orders";
import OrderDetails from "./OrderDetails";
import Customers from "./Customers";
import Settings from "./Settings";

export default function AdminLayout({ onLogout }) {
  const [page, setPage] = useState("dashboard");
  const navigate = useNavigate();
  const location = useLocation();

  // Update page state based on URL path
  useEffect(() => {
    const path = location.pathname.replace("/admin/", "");
    if (path === "orders" || path.startsWith("orders/")) {
      setPage("orders");
    } else if (path === "products" || path.startsWith("products/")) {
      setPage("products");
    } else if (path === "customers") {
      setPage("customers");
    } else if (path === "settings") {
      setPage("settings");
    } else if (path === "dashboard" || path === "") {
      setPage("dashboard");
    }
  }, [location]);

  const getTitle = () => {
    if (location.pathname.includes("/orders/") && page === "orders") {
      return "Order Details";
    }
    switch (page) {
      case "products": return "Products";
      case "add": return "Add Product";
      case "orders": return "Orders";
      case "customers": return "Customers";
      case "settings": return "Settings";
      default: return "Dashboard";
    }
  };

  // Handle page change and navigation
  const handlePageChange = (newPage) => {
    setPage(newPage);
    if (newPage === "orders") {
      navigate("/admin/orders");
    } else if (newPage === "products") {
      navigate("/admin/products");
    } else if (newPage === "add") {
      navigate("/admin/products/add");
    } else if (newPage === "customers") {
      navigate("/admin/customers");
    } else if (newPage === "settings") {
      navigate("/admin/settings");
    } else {
      navigate("/admin/dashboard");
    }
  };

  return (
    <div className="admin-layout">
      <Sidebar setPage={handlePageChange} onLogout={onLogout} active={page} />

      <div className="main-area">
        {/* Top Header */}
        <div className="topbar">
          <h2>{getTitle()}</h2>
          <div className="admin-info">👤 Admin</div>
        </div>

        {/* Page Content with Routes */}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/add" element={<ProductForm />} />
            <Route path="/products/edit/:id" element={<ProductForm />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:orderId" element={<OrderDetails />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}