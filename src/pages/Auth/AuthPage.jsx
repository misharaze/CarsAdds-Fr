import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import "./AuthPage.scss";
import { Context } from "../../index";
import Button from "../../components/ui/Button/Button";
import { API_URL } from "../../config/api.js";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const navigate = useNavigate();
  const { user } = useContext(Context);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();

    // 🔐 MOT DE PASSE OUBLIÉ
    if (mode === "forgot") {
      const res = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email })
      });

      if (res.ok) {
        toast.success(
          "📩 Si l’email existe, un message a été envoyé"
        );
        setMode("login");
      } else {
        toast.error("Erreur lors de l’envoi");
      }
      return;
    }

    // 🔐 CONNEXION / INSCRIPTION
    const url =
      mode === "login"
        ? `${API_URL}/api/auth/login`
        : `${API_URL}/api/auth/register`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Erreur");
        return;
      }

      localStorage.setItem("token", data.token);

      const profileRes = await fetch(
        `${API_URL}/api/user/profile`,
        {
          headers: {
            Authorization: `Bearer ${data.token}`
          }
        }
      );

      const profile = await profileRes.json();

      console.log("PROFILE FROM SERVER:", profile);

      user.login({
        id: profile.user.id,
        email: profile.user.email,
        role: profile.user.role,
        avatar: profile.user.avatar
      });

      toast.success("✅ Connexion réussie !");
      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (e) {
      toast.error("Serveur indisponible");
    }
  };

  return (
    <div className="auth-split">
      {/* LEFT — VISUEL */}
      <div className="auth-split__visual">
        <div className="auth-visual__content">
          <h1>CarPortal</h1>
          <p>
            Plateforme premium d’annonces.
            <br />
            Fiable. Rapide. Moderne.
          </p>
        </div>
      </div>

      {/* RIGHT — FORMULAIRE */}
      <div className="auth-split__form">
        <div className="auth__card">
          <div className="auth__tabs">
            <button
              className={mode === "login" ? "active" : ""}
              onClick={() => setMode("login")}
            >
              Connexion
            </button>

            <button
              className={mode === "register" ? "active" : ""}
              onClick={() => setMode("register")}
            >
              Inscription
            </button>

            <span
              className={`auth__tabs-indicator ${
                mode === "register" ? "right" : "left"
              }`}
            />
          </div>

          <form className="auth__form" onSubmit={submit}>
            <h2>
              {mode === "login" && "Bienvenue"}
              {mode === "register" && "Créer un compte"}
              {mode === "forgot" &&
                "Récupération du mot de passe"}
            </h2>

            {mode === "register" && (
              <input
                name="name"
                placeholder="Nom"
                value={form.name}
                onChange={handleChange}
                required
              />
            )}

            <input
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            {mode !== "forgot" && (
              <input
                name="password"
                type="password"
                placeholder="Mot de passe"
                value={form.password}
                onChange={handleChange}
                required
              />
            )}

            {mode === "login" && (
              <button
                type="button"
                className="auth__forgot"
                onClick={() => setMode("forgot")}
              >
                Mot de passe oublié ?
              </button>
            )}

            <button type="submit" className="auth__btn">
              {mode === "login" && "Se connecter"}
              {mode === "register" && "S’inscrire"}
              {mode === "forgot" && "Envoyer le lien"}
            </button>

            {mode === "forgot" && (
              <Button
                type="button"
                className="auth__back"
                onClick={() => setMode("login")}
              >
                ← Retour à la connexion
              </Button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
