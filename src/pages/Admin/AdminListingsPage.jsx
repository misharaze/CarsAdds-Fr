import { useEffect, useState } from "react";
import Button from "../../components/ui/Button/Button.jsx";
import Modal from "../../components/ui/Modal/Modal.jsx";
import "./AdminListingsPage.scss";
import { API_URL } from "../../config/api.js";

export default function AdminListingsPage() {
  const [items, setItems] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");

  // 👇 modal unique
  const [modal, setModal] = useState(null);

  const token = localStorage.getItem("token");

  const load = async () => {
    const params = new URLSearchParams();
    if (statusFilter) params.append("status", statusFilter);
    if (search) params.append("search", search);

    const res = await fetch(
      `${API_URL}/api/admin/listings?${params.toString()}`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    const data = await res.json();
    setItems(Array.isArray(data.items) ? data.items : []);
  };

  useEffect(() => {
    load();
  }, []);

  // ✅ confirmation du changement de statut
  const confirmStatus = async () => {
    if (!modal) return;

    await fetch(
      `${API_URL}/api/admin/listings/${modal.id}/status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: modal.type })
      }
    );

    setModal(null);
    load();
  };

  // ✅ suppression
  const confirmDelete = async () => {
    if (!modal) return;

    await fetch(
      `${API_URL}/api/admin/listings/${modal.id}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    setModal(null);
    load();
  };

  return (
    <div className="admin-listings">
      <h1>Annonces</h1>

      {/* FILTRES */}
      <div className="admin-listings__filters">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          <option value="pending">En modération</option>
          <option value="approved">Approuvées</option>
          <option value="rejected">Rejetées</option>
        </select>

        <input
          placeholder="Recherche par marque / modèle"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Button onClick={load}>Appliquer</Button>
      </div>

      {/* TABLEAU */}
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Photo</th>
            <th>Marque / Modèle</th>
            <th>Prix</th>
            <th>Statut</th>
            <th>Utilisateur</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((l) => (
            <tr key={l.id}>
              <td>{l.id}</td>

              <td>
                {l.image && (
                  <img
                    src={l.image}
                    alt=""
                    style={{
                      width: 80,
                      height: 50,
                      objectFit: "cover"
                    }}
                  />
                )}
              </td>

              <td>
                {l.brand} {l.model}
              </td>
              <td>{l.price} €</td>
              <td>{l.status}</td>
              <td>{l.User?.email}</td>

              <td className="admin-table__actions">
                <Button
                  success
                  disabled={l.status === "approved"}
                  onClick={() =>
                    setModal({ type: "approved", id: l.id })
                  }
                >
                  Approuver
                </Button>

                <Button
                  danger
                  disabled={l.status === "rejected"}
                  onClick={() =>
                    setModal({ type: "rejected", id: l.id })
                  }
                >
                  Rejeter
                </Button>

                <Button
                  variant="danger"
                  onClick={() =>
                    setModal({ type: "delete", id: l.id })
                  }
                >
                  Supprimer
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ================= MODAL ================= */}
      <Modal
        open={!!modal}
        title={
          modal?.type === "delete"
            ? "Supprimer l’annonce ?"
            : modal?.type === "approved"
            ? "Approuver l’annonce ?"
            : "Rejeter l’annonce ?"
        }
        onClose={() => setModal(null)}
      >
        {modal?.type === "delete" && (
          <>
            <p>Cette action est irréversible.</p>
            <Button danger onClick={confirmDelete}>
              Oui, supprimer
            </Button>
          </>
        )}

        {modal?.type === "approved" && (
          <>
            <p>
              L’annonce sera visible par tous les utilisateurs.
            </p>
            <Button onClick={confirmStatus}>
              Confirmer
            </Button>
          </>
        )}

        {modal?.type === "rejected" && (
          <>
            <p>
              L’annonce sera rejetée et masquée.
            </p>
            <Button danger onClick={confirmStatus}>
              Rejeter
            </Button>
          </>
        )}
      </Modal>
    </div>
  );
}
