import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./products.css";

const Mobiles = () => {
  const navigate = useNavigate();
  const [mobiles, setMobiles] = useState([]);

  const get_mobiles = async () => {
    const { data } = await axios.get("http://localhost:8000/mobiles");
    setMobiles(data);
  };

  useEffect(() => {
    get_mobiles();
  }, []);

  const product_details = (product) => {
    navigate("/detailedproduct", { state: { product } });
  };

  return (
    <div className="products-wrapper">
      {mobiles.length === 0 ? (
        <p className="loading-state">Loading mobiles...</p>
      ) : (
        <div className="products-grid">
          {mobiles.map((mobile, index) => (
            <div
              key={mobile.id || index}
              className="product-card"
              onClick={() => product_details(mobile)}
              tabIndex={0}
              onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && product_details(mobile)}
              role="button"
              aria-pressed="false"
            >
              <div className="img-wrapper">
                <img
                  src={mobile.image}
                  alt={mobile.name}
                  loading="lazy"
                  className="product-img"
                />
              </div>
              <div className="product-info">
                <h2>{mobile.name}</h2>
                <h3>₹{mobile.cost}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Mobiles;
