import { useState } from "react";
import toast from "react-hot-toast";
import { API_URL } from "../../config/api.js";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await fetch(`${API_URL}/api/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });

    toast.success("Si l'eamil est correct, Vous allez recevoir un mail");
  };

  return (
    <div className="auth__card">
      <h2>Modifier le mot de passe </h2>

      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <button>Envoyer un lien de réinitialisation </button>
      </form>
    </div>
  );
}
