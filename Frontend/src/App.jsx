import { useAuth } from "./context/AuthContext";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import Dashboard from "./components/Dashboard";

export default function App() {
  const { view } = useAuth();

  return (
    <div className="page">
      <header className="header">
        <span className="logo">AuthApp</span>
      </header>

      <main className="main">
        {view === "login" && <LoginForm />}
        {view === "register" && <RegisterForm />}
        {view === "dashboard" && <Dashboard />}
      </main>
    </div>
  );
}
