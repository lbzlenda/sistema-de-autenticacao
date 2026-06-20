import { useAuth } from "../context/AuthContext";
import UsersList from "./UsersList";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="card dashboard-card">
      <div className="dashboard-top">
        <div className="user-info">
          <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
          <div>
            <p className="user-name">{user.name}</p>
            <p className="user-email">{user.email}</p>
          </div>
        </div>
        <button className="btn-logout" onClick={logout}>
          Sair
        </button>
      </div>

      <UsersList />
    </div>
  );
}
