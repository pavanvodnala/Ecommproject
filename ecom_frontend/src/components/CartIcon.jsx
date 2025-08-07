import { useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "./CartContext";

const CartIcon = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ position: "relative", cursor: "pointer" }}
      onClick={() => navigate("/cart")}>
      <FaShoppingCart size={28} color="#1976d2" />
      {count > 0 &&
        <span style={{
          position: "absolute", right: -8, top: -8, background: "#ff1744",
          color: "#fff", borderRadius: "50%", padding: "2px 7px", fontWeight: 700, fontSize: "0.8rem"
        }}>{count}</span>
      }
    </div>
  );
};
export default CartIcon;