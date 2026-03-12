import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ show: false, orderId: null, orderName: "" });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/admin/orders");
      
      if (!response.ok) {
        throw new Error("Failed to fetch orders");
      }
      
      const data = await response.json();
      setOrders(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to load orders. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const formatOrders = (orders) => {
    return orders.map(order => ({
      id: order.id,
      name: order.customerName,
      email: order.email,
      phone: order.phone,
      address: order.address,
      status: order.status || "Pending",
      total: `PKR ${order.totalAmount.toFixed(2)}`,
      createdAt: new Date(order.createdAt).toLocaleDateString(),
      items: order.items || [],
    }));
  };

  const filteredOrders = () => {
    const formattedOrders = formatOrders(orders);
    if (filter === "all") return formattedOrders;
    return formattedOrders.filter((o) => o.status === filter);
  };

  const getStatusClass = (status) => {
    if (status === "Delivered") return "status delivered";
    if (status === "Pending") return "status pending";
    if (status === "Cancelled") return "status cancelled";
    if (status === "Processing") return "status processing";
    if (status === "Shipped") return "status shipped";
    return "status pending";
  };

  // Navigate to order details page
  const viewOrderDetails = (orderId) => {
    navigate(`/admin/orders/${orderId}`);
  };

  // Open delete confirmation modal
  const confirmDelete = (orderId, orderName) => {
    setDeleteModal({ show: true, orderId, orderName });
  };

  // Close delete modal
  const closeDeleteModal = () => {
    setDeleteModal({ show: false, orderId: null, orderName: "" });
  };

  // Delete order function
  const deleteOrder = async () => {
    try {
      setDeleting(true);
      const response = await fetch(`http://localhost:3000/admin/orders/${deleteModal.orderId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to delete order");
      }

      // Remove order from state
      setOrders(orders.filter(order => order.id !== deleteModal.orderId));
      
      // Show success message
      alert("Order deleted successfully");
      
      // Close modal
      closeDeleteModal();
    } catch (err) {
      console.error("Error deleting order:", err);
      alert(err.message || "Failed to delete order. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  const handleRetry = () => {
    fetchOrders();
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-header">
          <h1>Orders Management</h1>
        </div>
        <div className="orders-card loading-state">
          <div className="loading-spinner">Loading orders...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="orders-header">
          <h1>Orders Management</h1>
        </div>
        <div className="orders-card error-state">
          <p className="error-message">{error}</p>
          <button onClick={handleRetry} className="retry-button">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const displayedOrders = filteredOrders();

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>Orders Management</h1>
        <div className="header-controls">
          <select 
            onChange={(e) => setFilter(e.target.value)} 
            value={filter}
            className="filter-select"
          >
            <option value="all">All Orders</option>
            <option value="Delivered">Delivered</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <button onClick={fetchOrders} className="refresh-button">
            Refresh
          </button>
        </div>
      </div>

      <div className="orders-card">
        {displayedOrders.length === 0 ? (
          <div className="no-orders">
            <p>No orders found</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {displayedOrders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.name}</td>
                  <td>{order.total}</td>
                  <td>
                    <span className={getStatusClass(order.status)}>
                      {order.status}
                    </span>
                  </td>
                  <td>{order.createdAt}</td>
                  <td className="actions-cell">
                    <button 
                      className="view-button"
                      onClick={() => viewOrderDetails(order.id)}
                      title="View Order Details"
                    >
                      View
                    </button>
                    <button 
                      className="delete-button"
                      onClick={() => confirmDelete(order.id, order.name)}
                      title="Delete Order"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <div className="modal-overlay" onClick={closeDeleteModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Confirm Delete</h2>
              <button className="close-button" onClick={closeDeleteModal}>×</button>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete order from <strong>{deleteModal.orderName}</strong>?</p>
              <p className="warning-text">This action cannot be undone. All order items will also be deleted.</p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-secondary" 
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>
              <button 
                className="btn-danger" 
                onClick={deleteOrder}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete Order"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}