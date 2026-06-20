import { useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function LoginForm() {
  const { login, setView } = useAuth();
  const [serverMsg, setServerMsg] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setServerMsg(null);
    setIsSuccess(false);
    try {
      const res = await api.post("/auth/login", {
        email: data.email,
        password: data.password,
      });
      setIsSuccess(true);
      setServerMsg(res.data.message);
      login(res.data.user);
    } catch (err) {
      setIsSuccess(false);
      setServerMsg(
        err.response?.data?.message || "Erro ao conectar com o servidor."
      );
    }
  };

  return (
    <div className="card">
      <h2>Entrar</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            placeholder="seu@email.com"
            {...register("email", {
              required: "E-mail é obrigatório.",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "E-mail inválido.",
              },
            })}
          />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        <div className="field">
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            placeholder="Sua senha"
            {...register("password", {
              required: "Senha é obrigatória.",
            })}
          />
          {errors.password && (
            <span className="error">{errors.password.message}</span>
          )}
        </div>

        {serverMsg && (
          <p className={isSuccess ? "msg-success" : "msg-error"}>{serverMsg}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Entrando..." : "Entrar"}
        </button>
      </form>

      <p className="switch">
        Não tem conta?{" "}
        <button className="link-btn" onClick={() => setView("register")}>
          Cadastrar-se
        </button>
      </p>
    </div>
  );
}
