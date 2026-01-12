import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import toast from "react-hot-toast";
import "./ResetPasswordPage.scss";
import { API_URL } from "../../config/api";
export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch(`${API_URL}/api/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password })
    });

    if (res.ok) {
      toast.success("🔐 Mode de passe modifier");
      navigate("/auth");
    } else {
      toast.error("Lien non valide");
    }
  };

  return (
    <div className="reset">
      <form className="reset__card" onSubmit={submit}>
        <h2>Changer le mot de passe </h2>
        <input
          type="password"
          placeholder="Nouveau mot de passe "
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button className="primary">Enregistrer</button>
      </form>
    </div>
  );
}
