// src/pages/Login.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(translateError(err.code));
    }
    setLoading(false);
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>ចូលគណនី</h2>
        {error && <p className="error-msg">{error}</p>}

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
          {loading ? "កំពុងចូល..." : "ចូល"}
        </button>

        <p className="switch-auth">
          មិនទាន់មានគណនី? <Link to="/register">ចុះឈ្មោះ</Link>
        </p>
      </form>
    </div>
  );
}

function translateError(code) {
  switch (code) {
    case "auth/user-not-found":
      return "រកមិនឃើញគណនីនេះទេ";
    case "auth/wrong-password":
      return "ពាក្យសម្ងាត់មិនត្រឹមត្រូវ";
    case "auth/invalid-email":
      return "អ៊ីមែលមិនត្រឹមត្រូវ";
    case "auth/invalid-credential":
      return "អ៊ីមែល ឬ ពាក្យសម្ងាត់មិនត្រឹមត្រូវ";
    default:
      return "មានបញ្ហាកើតឡើង សូមព្យាយាមម្តងទៀត";
  }
}
