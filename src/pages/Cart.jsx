// src/pages/Cart.jsx
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { cartItems, removeFromCart, updateQty, totalPrice } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  function handleCheckout() {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    navigate("/checkout");
  }

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1 className="page-title">កន្ត្រករបស់អ្នក</h1>
        <p>កន្ត្រករបស់អ្នកនៅទទេ។</p>
        <Link to="/" className="btn-primary-link">ត្រលប់ទៅទិញឥវ៉ាន់</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">កន្ត្រករបស់អ្នក</h1>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="cart-item-info">
              <p className="product-name">{item.name}</p>
              <p className="product-price">${Number(item.price).toFixed(2)}</p>
            </div>
            <div className="qty-control">
              <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
            </div>
            <p className="line-total">${(item.price * item.qty).toFixed(2)}</p>
            <button className="btn-remove" onClick={() => removeFromCart(item.id)}>
              លុប
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>សរុប: ${totalPrice.toFixed(2)}</h3>
        <button className="btn-primary" onClick={handleCheckout}>
          បន្តទៅការទូទាត់
        </button>
      </div>
    </div>
  );
}
