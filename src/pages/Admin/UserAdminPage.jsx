import { useEffect, useState } from "react";
import Button from "../../components/ui/Button/Button.jsx";
import Modal from "../../components/ui/Modal/Modal.jsx";
import { API_URL } from "../../config/api.js";
import GlassButton from "../../components/GlassButton/GlassButton.jsx";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [confirm, setConfirm] = useState(null);
  const token = localStorage.getItem("token");

  const load = async () => {
    try {
      if (!token) {
        console.warn("Aucun token");
        setUsers([]);
        return;
      }

      const res = await fetch(`${API_URL}/api/admin/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) {
        throw new Error("Erreur lors du chargement des utilisateurs");
      }

      const data = await res.json();

      console.log("RÉPONSE COMPLÈTE :", data);

      // setUsers(Array.isArray(data) ? data : []);
      setUsers(Array.isArray(data.items) ? data.items : []);
    } catch (err) {
      console.error(err);
      setUsers([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async () => {
    await fetch(`${API_URL}/api/admin/users/${confirm.id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    setConfirm(null);
    load();
  };

  return (
    <>
      <h1>Utilisateurs</h1>

      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Rôle</th>
            <th>Statut</th>
            <th />
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>{u.isBanned ? "Bloqué" : "Actif"}</td>
              <td>
                <GlassButton danger onClick={() => setConfirm(u)}>
                  Supprimer
                </GlassButton>
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td
                colSpan={5}
                style={{ textAlign: "center", opacity: 0.6 }}
              >
                Aucun utilisateur trouvé
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <Modal
        open={!!confirm}
        title="Confirmation"
        onClose={() => setConfirm(null)}
      >
        <p>Supprimer l’utilisateur {confirm?.email} ?</p>
        <Button danger onClick={remove}>
          Oui, supprimer
        </Button>
      </Modal>
    </>
  );
}
