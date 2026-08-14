// src/pages/Home.jsx
import { useEffect, useMemo, useState } from "react";
import { collection, getDocs, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import ProductCard from "../components/ProductCard";

const sampleProducts = [
  {
    name: "Canvas Backpack",
    price: 12.5,
    category: "Bags",
    stock: 20,
    description: "Durable canvas backpack, perfect for students and travel",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=600&fit=crop",
  },
  {
    name: "Bluetooth Earbuds",
    price: 25,
    category: "Electronics",
    stock: 15,
    description: "Wireless earbuds with clear sound and long battery life",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&h=600&fit=crop",
  },
  {
    name: "Cotton T-Shirt",
    price: 8,
    category: "Clothing",
    stock: 50,
    description: "100% cotton t-shirt, comfortable for all seasons",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop",
  },
  {
    name: "Smart Watch",
    price: 40,
    category: "Electronics",
    stock: 10,
    description: "Fitness tracker smartwatch with phone connectivity",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop",
  },
  {
    name: "Stainless Steel Water Bottle",
    price: 6.5,
    category: "Accessories",
    stock: 30,
    description: "Keeps drinks hot or cold for hours, made of stainless steel",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=600&fit=crop",
  },
  {
    name: "Resistance Band",
    price: 5,
    category: "Sports",
    stock: 25,
    description: "Great for daily home workouts and stretching",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&h=600&fit=crop",
  },
  {
    name: "Running Shoes",
    price: 45,
    category: "Sports",
    stock: 18,
    description: "Lightweight running shoes with breathable mesh upper",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop",
  },
  {
    name: "Classic Sunglasses",
    price: 15,
    category: "Accessories",
    stock: 22,
    description: "UV-protective sunglasses with a timeless frame design",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop",
  },
  {
    name: "Ceramic Coffee Mug",
    price: 7,
    category: "Home",
    stock: 40,
    description: "Simple ceramic mug, dishwasher and microwave safe",
    image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?w=600&h=600&fit=crop",
  },
  {
    name: "Minimalist Desk Lamp",
    price: 22,
    category: "Home",
    stock: 12,
    description: "Adjustable LED desk lamp with warm and cool light modes",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&h=600&fit=crop",
  },
];

const trustPoints = [
  { icon: "truck", title: "Free shipping", desc: "On orders over $30" },
  { icon: "shield", title: "Secure checkout", desc: "Your data stays protected" },
  { icon: "refresh", title: "Easy returns", desc: "30-day return window" },
  { icon: "headset", title: "Support 24/7", desc: "We're here to help" },
];

function TrustIcon({ name }) {
  const icons = {
    truck: <path d="M1 3h13v13H1zM14 8h4l3 3v5h-7V8ZM3.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM17.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
    shield: <path d="M12 2 3 6v6c0 5 3.5 8.5 9 10 5.5-1.5 9-5 9-10V6l-9-4Z" />,
    refresh: <path d="M21 12a9 9 0 1 1-2.64-6.36M21 4v6h-6" />,
    headset: <path d="M3 14v-2a9 9 0 0 1 18 0v2M3 14a3 3 0 0 0 3 3h1v-6H5a2 2 0 0 0-2 2ZM21 14a3 3 0 0 1-3 3h-1v-6h2a2 2 0 0 1 2 2Z" />,
  };
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
}

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  async function fetchProducts() {
    setLoading(true);
    const snapshot = await getDocs(collection(db, "products"));
    const list = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    setProducts(list);
    setLoading(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function handleSeed() {
    setSeeding(true);
    for (const product of sampleProducts) {
      await addDoc(collection(db, "products"), product);
    }
    await fetchProducts();
    setSeeding(false);
  }

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(set)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, search, activeCategory]);

  if (loading) return <div className="container"><p>Loading products...</p></div>;

  return (
    <div className="container">
      <div className="hero">
        <p className="hero-eyebrow">New arrivals every week</p>
        <h1>Everyday essentials, thoughtfully picked.</h1>
        <p>Quality goods at fair prices — shipped fast, backed by easy returns.</p>
        <a href="#products" className="btn-primary hero-cta">Shop now</a>
      </div>

      <div className="trust-strip">
        {trustPoints.map((t) => (
          <div className="trust-item" key={t.title}>
            <span className="trust-icon"><TrustIcon name={t.icon} /></span>
            <div>
              <p className="trust-title">{t.title}</p>
              <p className="trust-desc">{t.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div id="products" className="section-header">
        <h2 className="page-title">All products</h2>
        {products.length > 0 && <span className="item-count">{filteredProducts.length} of {products.length} items</span>}
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products yet. Click below to load sample data.</p>
          <button className="btn-primary" onClick={handleSeed} disabled={seeding}>
            {seeding ? "Adding..." : "Enter sample data (Seed Sample Data)"}
          </button>
        </div>
      ) : (
        <>
          <div className="filter-bar">
            <div className="search-box">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="category-chips">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`chip ${activeCategory === cat ? "chip-active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <p>No products match your search.</p>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
