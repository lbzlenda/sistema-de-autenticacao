import { useState } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function RegisterForm() {
  const { setView } = useAuth();
  const [serverMsg, setServerMsg] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const password = watch("password");

  const onSubmit = async (data) => {
    setServerMsg(null);
    setIsSuccess(false);
    try {
      const res = await api.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
      });
      setIsSuccess(true);
      setServerMsg(res.data.message);
    } catch (err) {
      setIsSuccess(false);
      setServerMsg(
        err.response?.data?.message || "Erro ao conectar com o servidor."
      );
    }
  };

  return (
    <div className="card">
      <h2>Criar Conta</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="name">Nome</label>
          <input
            id="name"
            type="text"
            placeholder="Seu nome completo"
            {...register("name", {
              required: "Nome é obrigatório.",
              minLength: {
                value: 2,
                message: "Nome deve ter pelo menos 2 caracteres.",
              },
            })}
          />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </div>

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
          {errors.email && (
            <span className="error">{errors.email.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="password">Senha</label>
          <input
            id="password"
            type="password"
            placeholder="Mínimo 6 caracteres"
            {...register("password", {
              required: "Senha é obrigatória.",
              minLength: {
                value: 6,
                message: "Senha deve ter pelo menos 6 caracteres.",
              },
            })}
          />
          {errors.password && (
            <span className="error">{errors.password.message}</span>
          )}
        </div>

        <div className="field">
          <label htmlFor="confirmPassword">Confirmar Senha</label>
          <input
            id="confirmPassword"
            type="password"
            placeholder="Repita a senha"
            {...register("confirmPassword", {
              required: "Confirmação de senha é obrigatória.",
              validate: (val) => val === password || "As senhas não coincidem.",
            })}
          />
          {errors.confirmPassword && (
            <span className="error">{errors.confirmPassword.message}</span>
          )}
        </div>

        {serverMsg && (
          <p className={isSuccess ? "msg-success" : "msg-error"}>{serverMsg}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>

      <p className="switch">
        Já tem conta?{" "}
        <button className="link-btn" onClick={() => setView("login")}>
          Entrar
        </button>
      </p>
    </div>
  );
}
