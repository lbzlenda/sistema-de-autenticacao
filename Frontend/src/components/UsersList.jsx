import { useState, useEffect } from "react";
import api from "../api/axios";

const LIMIT = 5;

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const fetchUsers = async (p) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`/auth/users?page=${p}&limit=${LIMIT}`);
      setUsers(res.data.users);
      setTotalPages(res.data.totalPages);
      setTotal(res.data.total);
    } catch {
      setError("Não foi possível carregar os usuários.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="users-list">
      <div className="users-list-header">
        <h3>Usuários Cadastrados</h3>
        {total > 0 && <span className="users-count">{total} no total</span>}
      </div>

      {loading && <p className="loading">Carregando...</p>}
      {error && <p className="msg-error">{error}</p>}

      {!loading && !error && (
        <>
          <table className="users-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Cadastro</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={4} className="empty-row">
                    Nenhum usuário encontrado.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u.id}>
                    <td className="td-id">{u.id}</td>
                    <td>{u.name}</td>
                    <td className="td-email">{u.email}</td>
                    <td className="td-date">
                      {new Date(u.created_at).toLocaleDateString("pt-BR")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="pagination">
            <button
              className="page-btn"
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
            >
              ← Anterior
            </button>
            <span className="page-info">
              Página {page} de {totalPages}
            </span>
            <button
              className="page-btn"
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= totalPages}
            >
              Próxima →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
