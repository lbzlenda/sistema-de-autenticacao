import { useState } from "react";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  const [view, setView] = useState("login"); // "login" | "register" | "dashboard"
  const [loggedUser, setLoggedUser] = useState(null);

  const handleLoginSuccess = (user) => {
    setLoggedUser(user);
    setView("dashboard");
  };

  const handleLogout = () => {
    setLoggedUser(null);
    setView("login");
  };

  return (
    <div className="page">
      <header className="header">
        <span className="logo">AuthApp</span>
      </header>

      <main className="main">
        {view === "login" && (
          <LoginForm
            onSwitchToRegister={() => setView("register")}
            onLoginSuccess={handleLoginSuccess}
          />
        )}
        {view === "register" && (
          <RegisterForm onSwitchToLogin={() => setView("login")} />
        )}
        {view === "dashboard" && (
          <Dashboard user={loggedUser} onLogout={handleLogout} />
        )}
      </main>
    </div>
  );
}
