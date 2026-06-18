export default function Dashboard({ user, onLogout }) {
  return (
    <div className="card">
      <h2>Bem-vindo!</h2>
      <div className="user-info">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <p className="user-name">{user.name}</p>
        <p className="user-email">{user.email}</p>
      </div>
      <button className="btn-logout" onClick={onLogout}>
        Sair
      </button>
    </div>
  );
}
