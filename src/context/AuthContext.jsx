// src/context/AuthContext.jsx
// Context នេះទុកសម្រាប់ចែករំលែកព័ត៌មាន User (Login state) ទៅគ្រប់ទំព័រ

import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ចុះឈ្មោះ (Register) User ថ្មី
  function register(email, password, displayName) {
    return createUserWithEmailAndPassword(auth, email, password).then(
      (result) => updateProfile(result.user, { displayName })
    );
  }

  // ចូល (Login)
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  // ចាកចេញ (Logout)
  function logout() {
    return signOut(auth);
  }

  // តាមដានស្ថានភាព Login រាល់ពេល App ដំណើរការ
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
