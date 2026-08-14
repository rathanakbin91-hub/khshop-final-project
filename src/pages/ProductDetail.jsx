// src/pages/ProductDetail.jsx
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProduct() {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProduct({ id: docSnap.id, ...docSnap.data() });
      }
      setLoading(false);
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (!product) return <div className="container"><p>Product not found</p></div>;

  return (
    <div className="container">
      <div className="product-detail">
        <img src={product.image} alt={product.name} />
        <div className="product-detail-info">
          {product.category && <span className="product-category">{product.category}</span>}
          <h1>{product.name}</h1>
          <p className="product-price">{Number(product.price).toFixed(2)}</p>
          <p className="product-desc">{product.description}</p>
          <p className="stock-info">
            In stock: <strong>{product.stock}</strong>
          </p>

          <div className="qty-control">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty((q) => q + 1)}>+</button>
          </div>

          <div className="action-buttons">
            <button
              className="btn-outline"
              onClick={() => addToCart(product, qty)}
            >
              Add to cart
            </button>
            <button
              className="btn-primary"
              onClick={() => {
                addToCart(product, qty);
                navigate("/cart");
              }}
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
