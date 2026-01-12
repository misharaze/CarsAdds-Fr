import { useEffect, useState } from "react";
import "./StatsPage.scss";
import { API_URL } from "../../config/api.js";

export default function AdminStatsPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${API_URL}/api/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setStats)
      .catch(console.error);
  }, []);

  if (!stats) return <p>Chargement des statistiques…</p>;

  return (
    <div className="admin-stats fade-in">
      <div className="admin-stats__header">
        <div>
          <h1>Statistiques du portail</h1>
          <p>Données actuelles en temps réel</p>
        </div>
      </div>

      <div className="admin-stats__grid">
        <div className="admin-stats__card admin-stats__card--wide">
          <h3>Vue d’ensemble</h3>

          <div className="admin-stats__summary-grid">
            <div>
              <span>Utilisateurs</span>
              <strong>{stats.users}</strong>
            </div>

            <div>
              <span>Annonces</span>
              <strong>{stats.listings}</strong>
            </div>

            <div>
              <span>Actifs aujourd’hui</span>
              <strong>{stats.activeToday}</strong>
            </div>

            <div>
              <span>Vendus ce mois-ci</span>
              <strong>{stats.soldThisMonth}</strong>
            </div>

            <div>
              <span>Prix moyen</span>
              <strong>{stats.avgPrice} €</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
