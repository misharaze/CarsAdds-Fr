import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button/Button";
import "./CreateListingAdmin.scss";
import { API_URL } from "../../config/api";

export default function CreateListingAdmin() {
  const token = localStorage.getItem("token");

  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const [form, setForm] = useState({
    brand: "",
    model: "",
    price: "",
    mileage: ""
  });

  /* ===== CHARGEMENT DES UTILISATEURS ===== */
  useEffect(() => {
    fetch(`${API_URL}/api/admin/users`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setUsers(data.items || []))
      .catch(() => toast.error("Erreur de chargement des utilisateurs"));
  }, []);

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  /* ===== CRÉATION D’UNE ANNONCE ===== */
  const submitOne = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (imageFile) {
      formData.append("image", imageFile);
    }

    if (selectedUser) {
      formData.append("userId", selectedUser);
    }

    const res = await fetch(`${API_URL}/api/admin/listings`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    if (res.ok) {
      toast.success("✅ Véhicule ajouté");
      setForm({ brand: "", model: "", price: "", mileage: "" });
      setImageFile(null);
      setSelectedUser("");
    } else {
      toast.error("Erreur lors de l’ajout");
    }
  };

  /* ===== IMPORTATION EN MASSE ===== */
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const text = await file.text();
    const data = JSON.parse(text);

    const res = await fetch(`${API_URL}/api/admin/listings/bulk`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ listings: data })
    });

    res.ok
      ? toast.success("📦 Importation en masse réussie")
      : toast.error("Erreur lors de l’importation");
  };

  return (
    <div className="admin-create">
      <h1 className="admin-title">➕ Création d’une annonce</h1>

      {/* ===== ANNONCE UNIQUE ===== */}
      <div className="admin-card">
        <h2>🚗 Ajouter un véhicule</h2>

        <form className="admin-form" onSubmit={submitOne}>
          <select
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            <option value="">👑 Au nom de l’administrateur</option>
            {users.map(u => (
              <option key={u.id} value={u.id}>
                {u.email}
              </option>
            ))}
          </select>

          <div className="grid">
            <input
              name="brand"
              placeholder="Marque"
              value={form.brand}
              onChange={change}
              required
            />
            <input
              name="model"
              placeholder="Modèle"
              value={form.model}
              onChange={change}
              required
            />
            <input
              name="price"
              placeholder="Prix (€)"
              value={form.price}
              onChange={change}
              required
            />
            <input
              name="mileage"
              placeholder="Kilométrage (km)"
              value={form.mileage}
              onChange={change}
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files[0])}
            />
          </div>

          <Button variant="success" type="submit">
            Enregistrer
          </Button>
        </form>
      </div>

      {/* ===== IMPORTATION EN MASSE ===== */}
      <div className="admin-card">
        <h2>📦 Importation en masse (JSON)</h2>

        <div className="upload-box">
          <input type="file" accept=".json" onChange={handleFileUpload} />
          <p>Téléchargez un fichier JSON contenant la liste des véhicules</p>
        </div>
      </div>
    </div>
  );
}
