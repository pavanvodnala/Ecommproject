import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./products.css";

const Laptops = () => {
  const navigate = useNavigate();
  const [laptops, setLaptops] = useState([]);

  const get_laptops = async () => {
    const { data } = await axios.get("http://localhost:8000/laptops");
    setLaptops(data);
  };

  useEffect(() => {
    get_laptops();
  }, []);

  const product_details = (product) => {
    navigate("/detailedproduct", { state: { product } });
  };

  return (
    <div className="products-wrapper">
      {laptops.length === 0 ? (
        <p className="loading-state">Loading laptops...</p>
      ) : (
        <div className="products-grid">
          {laptops.map((laptop, index) => (
            <div
              key={laptop.id || index}
              className="product-card"
              onClick={() => product_details(laptop)}
              tabIndex={0}
              onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && product_details(laptop)}
              role="button"
              aria-pressed="false"
            >
              <div className="img-wrapper">
                <img
                  src={laptop.image}
                  alt={laptop.name}
                  loading="lazy"
                  className="product-img"
                />
              </div>
              <div className="product-info">
                <h2>{laptop.name}</h2>
                <h3>₹{laptop.cost}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Laptops;
