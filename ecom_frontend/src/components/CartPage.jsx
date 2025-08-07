import React, { useRef, useEffect } from "react";
import { useCart } from "./CartContext";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./CartPage.css"; // Ensure you have appropriate styles for the cart page
// Razorpay script loader utility
const loadRazorpayScript = () =>
  new Promise(resolve => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const CartPage = () => {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const shouldRedirect = useRef(false);

  const handlePay = async () => {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Payment SDK failed to load. Check your connection.");
      return;
    }

    const options = {
      key: "rzp_live_0CAWJFt3q8oaUX",
      amount: (cartTotal || 0) * 100,
      currency: "INR",
      name: "My Store Invoice",
      description: `Products: ${cart.map(c => `${c.product.name} x${c.quantity}`).join(", ")}`,
      handler: function (response) {
        alert("Payment successful! Payment id: " + response.razorpay_payment_id);
        clearCart();
        shouldRedirect.current = true;
        navigate("/dashboard");
      },
      prefill: {
        name: "Customer",
        email: "customer@example.com",
      },
      notes: {
        items: cart.map(c => `${c.product.name} x ${c.quantity}`).join(", ")
      },
      theme: { color: "#1976d2" }
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  // After payment, navigate to dashboard
  useEffect(() => {
    if (shouldRedirect.current) {
      shouldRedirect.current = false;
      navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <div className="cart-page-container">
      <h2 style={{ marginBottom: "1rem" }}>Invoice</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Unit</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.product.id}>
                  <td>{item.product.name}</td>
                  <td>₹{item.product.cost}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.product.cost * item.quantity}</td>
                  <td>
                    <button
                      className="cart-remove-btn"
                      title="Remove item"
                      onClick={() => removeFromCart(item.product.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-invoice-total">
            <span><strong>Total:</strong></span>
            <span><strong>₹{cartTotal}</strong></span>
          </div>
          <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
            <button
              className="cart-pay-btn"
              onClick={handlePay}
              disabled={cart.length === 0}
            >
              Pay &#8377;{cartTotal}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
