import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./products.css";

const Headphones = () => {
  const navigate = useNavigate();
  const [headphones, setHeadphones] = useState([]);

  const get_headphones = async () => {
    const { data } = await axios.get("http://localhost:8000/headphones");
    setHeadphones(data);
  };

  useEffect(() => {
    get_headphones();
  }, []);

  const product_details = (product) => {
    navigate("/detailedproduct", { state: { product } });
  };

  return (
    <div className="products-wrapper">
      {headphones.length === 0 ? (
        <p className="loading-state">Loading headphones...</p>
      ) : (
        <div className="products-grid">
          {headphones.map((headphone, index) => (
            <div
              key={headphone.id || index}
              className="product-card"
              onClick={() => product_details(headphone)}
              tabIndex={0}
              onKeyDown={e => (e.key === "Enter" || e.key === " ") && product_details(headphone)}
              role="button"
              aria-pressed="false"
            >
              <div className="img-wrapper">
                <img
                  src={headphone.image}
                  alt={headphone.name}
                  loading="lazy"
                  className="product-img"
                />
              </div>
              <div className="product-info">
                <h2>{headphone.name}</h2>
                <h3>₹{headphone.cost}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Headphones;
