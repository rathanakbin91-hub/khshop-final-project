// src/components/ProtectedRoute.jsx
// Component នេះការពារទំព័រណាមួយ មិនឲ្យចូលបាន ប្រសិនបើមិនទាន់ Login

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
