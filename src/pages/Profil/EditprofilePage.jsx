import React, { useContext, useEffect, useState } from "react";
import "./EditProfilPage.scss";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Context } from "../../index";
import { API_URL } from "../../config/api";

export default function EditProfilePage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const { user: userStore } = useContext(Context);

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    about: "",
    avatar: ""
  });

  // ✅ CHARGEMENT DU PROFIL
  useEffect(() => {
    fetch(`${API_URL}/api/user/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setProfile(data.user))
      .catch(console.error);
  }, [token]);

  const change = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // ✅ SAUVEGARDE DU PROFIL (SANS AVATAR)
  const save = async (e) => {
    e.preventDefault();

    const payload = {
      name: profile.name,
      phone: profile.phone,
      city: profile.city,
      about: profile.about
    };

    try {
      const res = await fetch(`${API_URL}/api/user/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        toast.error("Erreur lors de l’enregistrement");
        return;
      }

      toast.success("Profil mis à jour");
      navigate("/profile");
    } catch {
      toast.error("Serveur indisponible");
    }
  };

  // ✅ TÉLÉVERSEMENT DE L’AVATAR
  const uploadAvatar = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("avatar", file);

    try {
      const res = await fetch(`${API_URL}/api/user/avatar`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Erreur de téléchargement");
        return;
      }

      // 🔥 MISE À JOUR IMMÉDIATE DU HEADER
      userStore.setAvatar(data.avatar);

      setProfile(prev => ({ ...prev, avatar: data.avatar }));
      toast.success("Avatar mis à jour");
    } catch {
      toast.error("Serveur indisponible");
    }
  };

  return (
    <div className="edit">
      <div className="edit__card">
        <h1>Modification du profil</h1>

        <form onSubmit={save}>
          <label>Nom</label>
          <input
            name="name"
            value={profile.name || ""}
            onChange={change}
          />

          <label>Email</label>
          <input value={profile.email || ""} disabled />

          <label>Téléphone</label>
          <input
            name="phone"
            value={profile.phone || ""}
            onChange={change}
          />

          <label>Ville</label>
          <input
            name="city"
            value={profile.city || ""}
            onChange={change}
          />

          <label>À propos</label>
          <textarea
            name="about"
            value={profile.about || ""}
            onChange={change}
          />

          <label>Avatar</label>
          <input
            type="file"
            accept="image/*"
            onChange={uploadAvatar}
          />

          <button className="edit__save">
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
}
