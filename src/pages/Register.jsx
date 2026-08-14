// src/pages/Register.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច 6 តួអក្សរ");
      return;
    }

    setLoading(true);
    try {
      await register(email, password, name);
      navigate("/");
    } catch (err) {
      setError(translateError(err.code));
    }
    setLoading(false);
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>ចុះឈ្មោះគណនីថ្មី</h2>
        {error && <p className="error-msg">{error}</p>}

        <label>ឈ្មោះ</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>អ៊ីមែល</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>ពាក្យសម្ងាត់</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="btn-primary full-width" type="submit" disabled={loading}>
          {loading ? "កំពុងបង្កើត..." : "ចុះឈ្មោះ"}
        </button>

        <p className="switch-auth">
          មានគណនីរួចហើយ? <Link to="/login">ចូល</Link>
        </p>
      </form>
    </div>
  );
}

function translateError(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "អ៊ីមែលនេះត្រូវបានប្រើប្រាស់រួចហើយ";
    case "auth/invalid-email":
      return "អ៊ីមែលមិនត្រឹមត្រូវ";
    case "auth/weak-password":
      return "ពាក្យសម្ងាត់ខ្សោយពេក";
    default:
      return "មានបញ្ហាកើតឡើង សូមព្យាយាមម្តងទៀត";
  }
}
