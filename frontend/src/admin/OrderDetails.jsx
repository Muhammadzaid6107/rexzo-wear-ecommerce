import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function OrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrderDetails();
  }, [orderId]);

  const fetchOrderDetails = async () => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:3000/admin/orders/${orderId}`);
      
      if (!response.ok) {
        throw new Error("Failed to fetch order details");
      }
      
      const data = await response.json();
      setOrder(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching order details:", err);
      setError("Failed to load order details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate("/admin/orders");
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const response = await fetch(`http://localhost:3000/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error("Failed to update order status");
      }

      // Refresh order details
      fetchOrderDetails();
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update order status");
    }
  };

  const getStatusClass = (status) => {
    if (status === "Delivered") return "status-badge delivered";
    if (status === "Pending") return "status-badge pending";
    if (status === "Cancelled") return "status-badge cancelled";
    if (status === "Processing") return "status-badge processing";
    if (status === "Shipped") return "status-badge shipped";
    return "status-badge";
  };

  if (loading) {
    return (
      <div className="order-details-container">
        <div className="loading-state">
          <div className="loading-spinner">Loading order details...</div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="order-details-container">
        <div className="error-state">
          <p className="error-message">{error || "Order not found"}</p>
          <button onClick={handleBack} className="back-button">
            Back to Orders
          </button>
        </div>
      </div>
    );
  }

  // Format date
  const orderDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="order-details-container">
      <div className="order-details-header">
        <button onClick={handleBack} className="back-button">
          ← Back to Orders
        </button>
        <h1>Order #{order.id}</h1>
        <div className="header-actions">
          <span className={getStatusClass(order.status || "Pending")}>
            {order.status || "Pending"}
          </span>
        </div>
      </div>

      <div className="order-details-content">
        {/* Customer Information */}
        <div className="details-section">
          <h2>Customer Information</h2>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Full Name:</span>
              <span className="detail-value">{order.customerName}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-value">{order.email}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">{order.phone}</span>
            </div>
          </div>
        </div>

        {/* Shipping Information */}
        <div className="details-section">
          <h2>Shipping Information</h2>
          <div className="details-grid">
            <div className="detail-item full-width">
              <span className="detail-label">Address:</span>
              <span className="detail-value">{order.address}</span>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="details-section">
          <h2>Order Summary</h2>
          <div className="order-summary-card">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>PKR {(order.totalAmount * 0.89).toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>PKR 5.99</span>
            </div>
            <div className="summary-row">
              <span>Tax (10%):</span>
              <span>PKR {(order.totalAmount * 0.1).toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount:</span>
              <span>PKR {order.totalAmount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="details-section">
          <h2>Order Items</h2>
          <div className="items-table">
            <div className="items-header">
              <div className="item-col product">Product</div>
              <div className="item-col price">Price</div>
              <div className="item-col quantity">Quantity</div>
              <div className="item-col total">Total</div>
            </div>
            <div className="items-body">
              {order.items && order.items.length > 0 ? (
                order.items.map((item, index) => (
                  <div key={index} className="item-row">
                    <div className="item-col product">
                      <div className="product-info">
                        {item.product?.image && (
                          <img 
                            src={item.product.image} 
                            alt={item.product?.name || "Product"}
                            className="product-image"
                          />
                        )}
                        <div className="product-details">
                          <span className="product-name">
                            {item.product?.name || `Product #${item.productId}`}
                          </span>
                          {item.product?.sku && (
                            <span className="product-sku">SKU: {item.product.sku}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="item-col price">
                      PKR {item.price.toFixed(2)}
                    </div>
                    <div className="item-col quantity">
                      {item.quantity}
                    </div>
                    <div className="item-col total">
                      PKR {(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-items">No items found</div>
              )}
            </div>
          </div>
        </div>

        {/* Order Timeline */}
        <div className="details-section">
          <h2>Order Timeline</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-icon">📅</div>
              <div className="timeline-content">
                <div className="timeline-title">Order Placed</div>
                <div className="timeline-date">{orderDate}</div>
              </div>
            </div>
            {/* Add more timeline items as needed */}
          </div>
        </div>

        {/* Update Status Section */}
        <div className="details-section">
          <h2>Update Order Status</h2>
          <div className="status-actions">
            <button 
              className="status-btn pending"
              onClick={() => handleStatusChange("Pending")}
            >
              Pending
            </button>
            <button 
              className="status-btn processing"
              onClick={() => handleStatusChange("Processing")}
            >
              Processing
            </button>
            <button 
              className="status-btn shipped"
              onClick={() => handleStatusChange("Shipped")}
            >
              Shipped
            </button>
            <button 
              className="status-btn delivered"
              onClick={() => handleStatusChange("Delivered")}
            >
              Delivered
            </button>
            <button 
              className="status-btn cancelled"
              onClick={() => handleStatusChange("Cancelled")}
            >
              Cancelled
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}