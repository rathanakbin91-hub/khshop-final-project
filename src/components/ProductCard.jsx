// src/components/ProductCard.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const lowStock = product.stock !== undefined && product.stock <= 10;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card-img-wrap">
        <img src={product.image} alt={product.name} />
        {lowStock && <span className="stock-badge">Only {product.stock} left</span>}
      </Link>
      <div className="product-info">
        {product.category && <span className="product-category">{product.category}</span>}
        <Link to={`/product/${product.id}`} className="product-name">
          {product.name}
        </Link>
        <p className="product-price">{Number(product.price).toFixed(2)}</p>
        <button className="btn-primary" onClick={() => addToCart(product, 1)}>
          Add to cart
        </button>
      </div>
    </div>
  );
}
