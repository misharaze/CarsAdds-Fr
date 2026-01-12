import React, { useEffect, useState } from "react";
import "./Profil.scss";
import { useLocation, useNavigate } from "react-router-dom";
import { API_URL } from "../../config/api";

export default function ProfilePage() {
  const [data, setData] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${API_URL}/api/user/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(resData => {
        // 👑 SI ADMIN — REDIRECTION VERS L’ADMIN
        if (resData.user.role === "admin") {
          navigate("/admin", { replace: true });
          return;
        }

        setData(resData);
      })
      .catch(console.error);
  }, [location.pathname, navigate]);

  if (!data) return <p>Chargement…</p>;

  const { user, stats, listings } = data;

  return (
    <div className="profile">
      <div className="profile__container">
        {/* SIDEBAR */}
        <aside className="profile__sidebar">
          <img
            src={
              user.avatar
                ? `${API_URL}${user.avatar}`
                : "/avatar-placeholder.png"
            }
            className="profile__avatar"
          />

          <h2>{user.name}</h2>
          <p className="profile__email">{user.email}</p>

          <div className="profile__info">
            <div>
              <span>Téléphone :</span>
              <p>{user.phone || "Non renseigné"}</p>
            </div>

            <div>
              <span>Ville :</span>
              <p>{user.city || "Non renseignée"}</p>
            </div>

            <div>
              <span>À propos :</span>
              <p>{user.about || "Non renseigné"}</p>
            </div>
          </div>

          <div className="profile__stats">
            <div>
              <span>{stats.listings}</span> Annonces
            </div>
            <div>
              <span>{stats.favorites}</span> Favoris
            </div>
            <div>
              <span>{stats.lastMonth}</span> Sur 30 jours
            </div>
          </div>

          <button
            className="profile__edit-btn"
            onClick={() => navigate("/profile/edit")}
          >
            Modifier le profil
          </button>
        </aside>

        {/* CONTENT */}
        <div className="profile__content">
          <h1>Espace personnel</h1>

          <div className="profile__section">
            <h3>Mes annonces</h3>

            <div className="profile__listing-list">
              {listings.length === 0 && (
                <p>Vous n’avez encore aucune annonce</p>
              )}

              {listings.map(item => (
                <div
                  key={item.id}
                  className="profile__listing"
                >
                  {item.brand} {item.model} — {item.price} €
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
