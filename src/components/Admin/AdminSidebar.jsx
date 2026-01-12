import { NavLink } from "react-router-dom";
import "./AdminSidebar.scss";

 function AdminSidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__logo">🚗 Admin</div>

      <nav>
        <NavLink to="/admin" end>📊 Dashboard</NavLink>
        <NavLink to="/admin/listings">📋 Annonces</NavLink>
        <NavLink to="/admin/users">👥 Utilisateurs</NavLink>
         <NavLink to="/admin/create">➕ Créer une annonce </NavLink>
        <NavLink to="/admin/stats">📈 Statistiques</NavLink>
        <NavLink to="/admin/settings">⚙️ Réglages</NavLink>
      </nav>
    </aside>
  );
}
export default AdminSidebar;
