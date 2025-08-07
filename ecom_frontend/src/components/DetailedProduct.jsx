import { useState } from "react";
import { useLocation } from "react-router-dom";
import "./detailedproduct.css";
import CartIcon from "./CartIcon";               // Make sure path is correct
import { useCart } from "./CartContext";         // Make sure path is correct

// import CartDrawer from "./CartDrawer";

const DetailedProduct = () => {
  const [cartOpen, setCartOpen] = useState(false);

  const location = useLocation();
  const product = location.state?.product;
  const { addToCart } = useCart();              // Get cart adding method

  if (!product) {
    return (
      
      <div className="detailed-product-center">
        
        <div className="detailed-product-card">
          <h2>Product not found.</h2>
        </div>
      </div>
    );
  }

  const { name, image, cost, qty } = product;
  const [selectedQty, setSelectedQty] = useState(1);

  const increaseQty = () => {
    if (selectedQty < qty) setSelectedQty(selectedQty + 1);
  };

  const decreaseQty = () => {
    if (selectedQty > 1) setSelectedQty(selectedQty - 1);
  };

  const handleAddToCart = () => {
    addToCart(product, selectedQty);
    // Optionally show a toast/snackbar here, or feedback
  };

  return (
    <div>
      <div style={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "1rem 2rem 0 0"
      }}>
        <CartIcon onClick={() => setCartOpen(true)} />
        {/* <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} /> */}
      </div>
      <div className="detailed-product-center">
        <div className="detailed-product-card">
          <div className="detailed-img-section">
            <img src={image} alt={name} className="detailed-product-img" loading="lazy" />
          </div>
          <div className="detailed-info-section">
            <h1 className="detailed-title">{name}</h1>
            <h2 className="detailed-price">₹{cost}</h2>
            <div className="detailed-qty">
              <span>Available Stock: </span>
              <span className="qty-count">{qty}</span>
            </div>
            <div className="qty-selector">
              <button 
                className="qty-btn" 
                onClick={decreaseQty}
                disabled={selectedQty <= 1}
              >-</button>
              <span className="selected-qty">{selectedQty}</span>
              <button 
                className="qty-btn" 
                onClick={increaseQty}
                disabled={selectedQty >= qty}
              >+</button>
            </div>
            <button className="add-to-cart-btn" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailedProduct;
