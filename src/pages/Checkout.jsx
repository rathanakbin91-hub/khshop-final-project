// src/pages/Checkout.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [placing, setPlacing] = useState(false);

  async function handlePlaceOrder(e) {
    e.preventDefault();
    setPlacing(true);

    try {
      await addDoc(collection(db, "orders"), {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        items: cartItems.map((item) => ({
          productId: item.id,
          name: item.name,
          price: item.price,
          qty: item.qty,
        })),
        total: totalPrice,
        address,
        phone,
        status: "pending",
        createdAt: serverTimestamp(),
      });

      clearCart();
      navigate("/orders");
    } catch (err) {
      alert("មានបញ្ហាកើតឡើងពេលកម្ម៉ង់៖ " + err.message);
    }

    setPlacing(false);
  }

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <p>កន្ត្រករបស់អ្នកទទេ។</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title">ការទូទាត់ប្រាក់</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <label>អាសយដ្ឋានដឹកជញ្ជូន</label>
          <textarea
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="ភូមិ សង្កាត់ ខណ្ឌ ក្រុង..."
          />

          <label>លេខទូរស័ព្ទ</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0XX XXX XXX"
          />

          <button className="btn-primary full-width" type="submit" disabled={placing}>
            {placing ? "កំពុងកម្ម៉ង់..." : `បញ្ជាទិញ • $${totalPrice.toFixed(2)}`}
          </button>
        </form>

        <div className="order-summary">
          <h3>សេចក្តីសង្ខេប</h3>
          {cartItems.map((item) => (
            <div className="summary-line" key={item.id}>
              <span>{item.name} x{item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-line total">
            <span>សរុប</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
