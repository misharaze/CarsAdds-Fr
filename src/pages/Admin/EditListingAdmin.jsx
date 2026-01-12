import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
//mport AdminModal from "../../components/admin/AdminModal.jsx";
import "./AdminEditListingPage.scss";
import { API_URL } from "../../config/api.js";
//const API_URL = "http://localhost:5001";

export default function AdminEditListingPage() {
  const { id } = useParams(); // /admin/listings/:id/edit
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  const [form, setForm] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    mileage: "",
    engineVolume: "",
    power: "",
    fuelType: "",
    gearbox: "",
    drive: "",
    color: "",
    condition: "",
    description: ""
  });

  // chargement de l’annonce
  useEffect(() => {
    const loadListing = async () => {
      try {
        const res = await fetch(
          `${API_URL}/api/listings?page=1&limit=1&id=${id}`
        );
        // s’il n’y a pas de filtre par id côté back,
        // on récupère toutes les annonces et on cherche par id
        const allRes = await fetch(`${API_URL}/api/listings`);
        const data = await allRes.json();

        const list = data.items || data;
        const found = Array.isArray(list)
          ? list.find((l) => String(l.id) === String(id))
          : null;

        if (!found) {
          toast.error("Annonce introuvable");
          navigate("/admin/listings");
          return;
        }

        setForm({
          brand: found.brand || "",
          model: found.model || "",
          year: found.year || "",
          price: found.price || "",
          mileage: found.mileage || "",
          engineVolume: found.engineVolume || "",
          power: found.power || "",
          fuelType: found.fuelType || "",
          gearbox: found.gearbox || "",
          drive: found.drive || "",
          color: found.color || "",
          condition: found.condition || "",
          description: found.description || ""
        });

        if (found.image) {
          setImagePreview(found.image);
        }
      } catch (e) {
        console.error(e);
        toast.error("Erreur lors du chargement de l’annonce");
        navigate("/admin/listings");
      } finally {
        setLoading(false);
      }
    };

    loadListing();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value ?? "");
      });

      if (imageFile) {
        formData.append("image", imageFile);
      }

      const res = await fetch(`${API_URL}/api/listings/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`
        },
        body: formData
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Erreur lors de l’enregistrement");
      }

      toast.success("Annonce mise à jour");
      navigate("/admin/listings");
    } catch (e) {
      console.error(e);
      toast.error(e.message || "Erreur lors de la mise à jour");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="admin-edit fade-in">
        <div className="admin-edit__loading">
          Chargement de l’annonce…
        </div>
      </div>
    );
  }

  return (
    <div className="admin-edit fade-in">
      <div className="admin-edit__header">
        <div>
          <h1>Modification de l’annonce #{id}</h1>
          <p>Modifiez les informations et enregistrez les changements</p>
        </div>
        <button
          type="button"
          className="admin-edit__back"
          onClick={() => navigate("/admin/listings")}
        >
          ← Retour à la liste
        </button>
      </div>

      <div className="admin-edit__content">
        <form className="admin-edit__form" onSubmit={handleSave}>
          <section>
            <h2>Informations principales</h2>
            <div className="admin-edit__grid">
              <div className="field">
                <label>Marque</label>
                <input
                  name="brand"
                  value={form.brand}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label>Modèle</label>
                <input
                  name="model"
                  value={form.model}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label>Année</label>
                <input
                  type="number"
                  name="year"
                  value={form.year}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Prix (€)</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Kilométrage (km)</label>
                <input
                  type="number"
                  name="mileage"
                  value={form.mileage}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Cylindrée</label>
                <input
                  name="engineVolume"
                  value={form.engineVolume}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Puissance (ch)</label>
                <input
                  name="power"
                  value={form.power}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Type de carburant</label>
                <input
                  name="fuelType"
                  value={form.fuelType}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Boîte de vitesses</label>
                <input
                  name="gearbox"
                  value={form.gearbox}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Transmission</label>
                <input
                  name="drive"
                  value={form.drive}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>Couleur</label>
                <input
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label>État</label>
                <select
                  name="condition"
                  value={form.condition}
                  onChange={handleChange}
                >
                  <option value="">Non spécifié</option>
                  <option value="new">Neuf</option>
                  <option value="used">Occasion</option>
                </select>
              </div>
            </div>
          </section>

          <section>
            <h2>Description</h2>
            <div className="field">
              <textarea
                name="description"
                rows={5}
                value={form.description}
                onChange={handleChange}
                placeholder="Description détaillée du véhicule, équipements, état, historique d’entretien…"
              />
            </div>
          </section>

          <section>
            <h2>Photo</h2>
            <div className="admin-edit__image-block">
              <div className="admin-edit__image-preview">
                {imagePreview ? (
                  <img src={imagePreview} alt="aperçu" />
                ) : (
                  <div className="admin-edit__image-placeholder">
                    Aucune image
                  </div>
                )}
              </div>
              <label className="admin-edit__image-upload">
                Remplacer la photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </label>
            </div>
          </section>

          <div className="admin-edit__actions">
            <button
              type="button"
              className="admin-edit__btn admin-edit__btn--ghost"
              onClick={() => navigate("/admin/listings")}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="admin-edit__btn admin-edit__btn--primary"
              disabled={saving}
            >
              {saving ? "Enregistrement…" : "Enregistrer les modifications"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
