import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("login"); // "login" | "register" | "dashboard"

  const login = (userData) => {
    setUser(userData);
    setView("dashboard");
  };

  const logout = () => {
    setUser(null);
    setView("login");
  };

  return (
    <AuthContext.Provider value={{ user, view, setView, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de AuthProvider");
  return ctx;
}
