// src/components/Footer.jsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="logo">
            <span className="logo-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </span>
            KhShop
          </div>
          <p className="footer-tagline">Everyday essentials, thoughtfully picked and delivered fast.</p>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Shop</p>
          <Link to="/">All products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/orders">My orders</Link>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Account</p>
          <Link to="/login">Sign in</Link>
          <Link to="/register">Create account</Link>
        </div>

        <div className="footer-col">
          <p className="footer-heading">Support</p>
          <span>Shipping & returns</span>
          <span>Contact us</span>
          <span>FAQ</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} KhShop — Built with React & Firebase.</p>
      </div>
    </footer>
  );
}
