// src/pages/OrderHistory.jsx
import { useEffect, useState } from "react";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function OrderHistory() {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      // ចំណាំ: query នេះត្រូវការ Composite Index នៅលើ Firestore
      // ប្រសិនបើមាន Error ស្តីពី index សូមចុច Link ក្នុង Console ដើម្បីបង្កើត Index ស្វ័យប្រវត្តិ
      const q = query(
        collection(db, "orders"),
        where("userId", "==", currentUser.uid),
        orderBy("createdAt", "desc")
      );
      const snapshot = await getDocs(q);
      setOrders(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    }
    fetchOrders();
  }, [currentUser]);

  if (loading) return <div className="container"><p>កំពុងផ្ទុក...</p></div>;

  return (
    <div className="container">
      <h1 className="page-title">ការកម្ម៉ង់របស់ខ្ញុំ</h1>

      {orders.length === 0 ? (
        <p>អ្នកមិនទាន់មានការកម្ម៉ង់ណាមួយនៅឡើយទេ។</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-header">
                <span>លេខកម្ម៉ង់: {order.id.slice(0, 8)}</span>
                <span className={`status status-${order.status}`}>
                  {order.status === "pending" ? "កំពុងរង់ចាំ" : order.status}
                </span>
              </div>
              {order.items.map((item, idx) => (
                <div className="summary-line" key={idx}>
                  <span>{item.name} x{item.qty}</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
              <div className="summary-line total">
                <span>សរុប</span>
                <span>${Number(order.total).toFixed(2)}</span>
              </div>
              <p className="order-address">អាសយដ្ឋាន: {order.address}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
