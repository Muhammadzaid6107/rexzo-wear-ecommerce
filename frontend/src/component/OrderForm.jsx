import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const item = location.state?.item || null;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "", // Changed from "United States" to empty string
    paymentMethod: "credit",
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
    size: "M",
    quantity: 1,
    specialInstructions: "",
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
    
    if (serverError) {
      setServerError("");
    }
  };

  const validateForm = () => {
    const newErrors = {};

  
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Phone number must be at least 10 digits";
    }

    
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.zipCode.trim()) {
      newErrors.zipCode = "ZIP code is required";
    } else if (!/^\d{5,6}$/.test(formData.zipCode)) {
      newErrors.zipCode = "ZIP code must be 5-6 digits";
    }
    
    
    if (!formData.country.trim()) {
      newErrors.country = "Country is required";
    } else if (formData.country.trim().length < 2) {
      newErrors.country = "Please enter a valid country name";
    }

    
    if (formData.paymentMethod === "credit") {
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = "Card number is required";
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ""))) {
        newErrors.cardNumber = "Card number must be 16 digits";
      }
      if (!formData.cardName.trim())
        newErrors.cardName = "Name on card is required";
      if (!formData.expiryDate.trim()) {
        newErrors.expiryDate = "Expiry date is required";
      } else if (!/^\d{2}\/\d{2}$/.test(formData.expiryDate)) {
        newErrors.expiryDate = "Expiry date must be MM/YY";
      }
      if (!formData.cvv.trim()) {
        newErrors.cvv = "CVV is required";
      } else if (!/^\d{3,4}$/.test(formData.cvv)) {
        newErrors.cvv = "CVV must be 3-4 digits";
      }
    }

    
    if (formData.quantity < 1)
      newErrors.quantity = "Quantity must be at least 1";
    if (!formData.agreeToTerms)
      newErrors.agreeToTerms = "You must agree to the terms";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      setServerError("");

      try {
        
        const fullAddress = `${formData.address}, ${formData.city}, ${formData.state} ${formData.zipCode}, ${formData.country}`;

      
        const orderData = {
          customerName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: fullAddress,
          items: [
            {
              productId: item.id,
              quantity: parseInt(formData.quantity),
            },
          ],
        };

        console.log("Sending order data:", orderData);

    
        const response = await fetch("http://localhost:3000/order/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to create order");
        }

        console.log("Order created successfully:", data);

      
        setOrderSubmitted(true);

        
        setTimeout(() => {
          navigate("/", {
            state: {
              orderDetails: formData,
              item: item,
              orderResponse: data,
            },
          });
        }, 2000);
      } catch (error) {
        console.error("Error creating order:", error);
        setServerError(
          error.message || "Failed to create order. Please try again.",
        );
        window.scrollTo({ top: 0, behavior: "smooth" });
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setErrors(newErrors);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData({ ...formData, cardNumber: formatted });
  };

  // Extract numeric price from string (e.g., "$99.99" -> 99.99)
  const extractPrice = (priceString) => {
    if (!priceString) return 0;
    // Remove any non-numeric characters except decimal point
    const numericValue = parseFloat(priceString.replace(/[^0-9.]/g, ""));
    return isNaN(numericValue) ? 0 : numericValue;
  };

  const itemPrice = extractPrice(item?.price);
  const subtotal = itemPrice * formData.quantity;
  const shipping = 5.99;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  if (!item) {
    return (
      <div className="order-form-error">
        <h2>No item selected</h2>
        <p>Please select an item to order from our collection.</p>
        <button onClick={() => navigate("/")} className="btn-primary">
          Return to Home
        </button>
      </div>
    );
  }

  if (orderSubmitted) {
    return (
      <div className="order-submitted">
        <div className="submitted-content">
          <div className="success-animation">
            <svg
              className="checkmark"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 52 52"
            >
              <circle
                className="checkmark-circle"
                cx="26"
                cy="26"
                r="25"
                fill="none"
              />
              <path
                className="checkmark-check"
                fill="none"
                d="M14.1 27.2l7.1 7.2 16.7-16.8"
              />
            </svg>
          </div>
          <h2>Order Submitted Successfully!</h2>
          <p>
            Thank you for your order. We'll send you a confirmation email
            shortly.
          </p>
          <p className="order-number">
            Order #: REX-{Math.floor(Math.random() * 1000000)}
          </p>
          <button onClick={() => navigate("/")} className="btn-primary">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-form-container">
      <div className="order-form-wrapper">
        <div className="order-header">
          <h1>Complete Your Order</h1>
          <p className="order-subtitle">
            You're just a few steps away from owning your new style
          </p>
        </div>

        {/* Display server error if any */}
        {serverError && (
          <div className="server-error-message">
            <p>{serverError}</p>
          </div>
        )}

        <div className="order-content">
          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-item">
              <img
                src={item.image}
                alt={item.title}
                className="summary-item-image"
              />
              <div className="summary-item-details">
                <h3>{item.title}</h3>
                <p className="summary-item-price">PKR {itemPrice.toFixed(2)}</p>
                <div className="summary-item-quantity">
                  <span>Quantity: {formData.quantity}</span>
                  <span>Size: {formData.size}</span>
                </div>
              </div>
            </div>
            <div className="summary-total">
              <span>Subtotal:</span>
              <span>PKR {subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-shipping">
              <span>Shipping:</span>
              <span>PKR {shipping.toFixed(2)}</span>
            </div>
            <div className="summary-tax">
              <span>Tax (10%):</span>
              <span>PKR {tax.toFixed(2)}</span>
            </div>
            <div className="summary-grand-total">
              <span>Total:</span>
              <span>PKR {total.toFixed(2)}</span>
            </div>
          </div>

          {/* Order Form */}
          <form onSubmit={handleSubmit} className="order-form">
            <div className="form-section">
              <h2>ORDER NOW</h2>

              <div className="form-group">
                <label htmlFor="fullName">Full Name *</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={errors.fullName ? "error" : ""}
                  placeholder="John Doe"
                  disabled={isSubmitting}
                />
                {errors.fullName && (
                  <span className="error-message">{errors.fullName}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "error" : ""}
                    placeholder="john@example.com"
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <span className="error-message">{errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={errors.phone ? "error" : ""}
                    placeholder="1234567890"
                    disabled={isSubmitting}
                  />
                  {errors.phone && (
                    <span className="error-message">{errors.phone}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">Street Address *</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={errors.address ? "error" : ""}
                  placeholder="123 Main St"
                  disabled={isSubmitting}
                />
                {errors.address && (
                  <span className="error-message">{errors.address}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="city">City *</label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className={errors.city ? "error" : ""}
                    placeholder="New York"
                    disabled={isSubmitting}
                  />
                  {errors.city && (
                    <span className="error-message">{errors.city}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="state">State *</label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className={errors.state ? "error" : ""}
                    placeholder="NY"
                    disabled={isSubmitting}
                  />
                  {errors.state && (
                    <span className="error-message">{errors.state}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="zipCode">ZIP Code *</label>
                  <input
                    type="text"
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    className={errors.zipCode ? "error" : ""}
                    placeholder="10001"
                    disabled={isSubmitting}
                  />
                  {errors.zipCode && (
                    <span className="error-message">{errors.zipCode}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="country">Country *</label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={errors.country ? "error" : ""}
                  placeholder="Enter your country"
                  autoComplete="country"
                />
                {errors.country && (
                  <span className="error-message">{errors.country}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="size">Size *</label>
                  <select
                    id="size"
                    name="size"
                    value={formData.size}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  >
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                    <option value="XXL">XXL</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="quantity">Quantity *</label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    min="1"
                    max="10"
                    value={formData.quantity}
                    onChange={handleChange}
                    className={errors.quantity ? "error" : ""}
                    disabled={isSubmitting}
                  />
                  {errors.quantity && (
                    <span className="error-message">{errors.quantity}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                  <span>Cash on Delivery</span>
                </label>
              </div>
            </div>

            <div className="form-section terms-section">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <span>
                  I agree to the{" "}
                  <a href="/terms" target="_blank" rel="noopener noreferrer">
                    Terms and Conditions
                  </a>{" "}
                  and{" "}
                  <a href="/privacy" target="_blank" rel="noopener noreferrer">
                    Privacy Policy
                  </a>{" "}
                  *
                </span>
              </label>
              {errors.agreeToTerms && (
                <span className="error-message">{errors.agreeToTerms}</span>
              )}
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="btn-secondary"
                disabled={isSubmitting}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Processing..." : "Place Order"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderForm;