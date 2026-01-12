import { useEffect, useState } from "react";
import AdminCard from "../../components/Admin/AdminCard.jsx";
import { API_URL } from "../../config/api.js";

export default function DashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${API_URL}/api/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(setStats)
      .catch(() => setStats(false));
  }, []);

  if (!stats) return <p style={{ color: "white" }}>Загрузка...</p>;

  return (
    <>
      <h1>Дашборд</h1>

      <div className="admin-dashboard__grid">
        <AdminCard title="Utilisateurs" value={stats.totalUsers} />
        <AdminCard title="Annonces" value={stats.totalListings} />
        <AdminCard title="Actif" value={stats.activeListings} />
        <AdminCard title="En cours d'approbation" value={stats.pendingListings} />
      </div>
    </>
  );
}
