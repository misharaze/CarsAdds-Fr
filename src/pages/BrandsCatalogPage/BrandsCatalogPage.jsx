import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BrandsCatalogPage.scss";
import { API_URL } from "../../config/api";

export default function BrandsCatalogPage() {
  const navigate = useNavigate();

  const [brands, setBrands] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  /* =========================
     CHARGEMENT DES MARQUES
  ========================== */
  useEffect(() => {
    async function loadBrands() {
      try {
        const res = await fetch(`${API_URL}/api/brands`);
        const data = await res.json();

        console.log("FULL RESPONSE:", data);

        setBrands(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("Erreur lors du chargement des marques", e);
        setBrands([]);
      } finally {
        setLoading(false);
      }
    }

    loadBrands();
  }, []);

  /* =========================
     FILTRAGE PAR RECHERCHE
  ========================== */
  const safeBrands = Array.isArray(brands) ? brands : [];

  const filteredBrands = safeBrands.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  /* =========================
     JSX
  ========================== */
  return (
    <div className="brands-page">
      {/* 🔥 HEADER */}
      <header className="brands-header">
        <h1>Catalogue automobile</h1>
        <p>
          Sélectionnez une marque et un modèle pour voir les annonces
        </p>
      </header>

      <div className="brands-layout">
        {/* =====================
            SIDEBAR (MARQUES)
        ====================== */}
        <aside className="brands-sidebar">
          <input
            type="text"
            placeholder="Rechercher une marque…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {loading && (
            <p className="sidebar-hint">Chargement des marques…</p>
          )}

          {!loading && filteredBrands.length === 0 && (
            <p className="sidebar-hint">Aucune marque trouvée</p>
          )}

          {!loading && filteredBrands.length > 0 && (
            <div className="brands-list">
              {filteredBrands.map((brand) => (
                <button
                  key={brand.name}
                  className={`brand-btn ${
                    selectedBrand?.name === brand.name ? "active" : ""
                  }`}
                  onClick={() => setSelectedBrand(brand)}
                >
                  {brand.name}
                </button>
              ))}
            </div>
          )}
        </aside>

        {/* =====================
            CONTENT (MODÈLES)
        ====================== */}
        <section className="brands-content">
          {loading && <p className="hint">Chargement…</p>}

          {!loading && !selectedBrand && (
            <p className="hint">Sélectionnez une marque à gauche</p>
          )}

          {selectedBrand && (
            <>
              <h2 className="brand-title">{selectedBrand.name}</h2>

              {selectedBrand.models?.length > 0 ? (
                <div className="models-grid">
                  {selectedBrand.models.map((model) => (
                    <div
                      key={model.name}
                      className="model-card clickable"
                      onClick={() =>
                        navigate(
                          `/listings?brand=${selectedBrand.name}&model=${model.name}`
                        )
                      }
                    >
                      <h3>{model.name}</h3>

                      <ul>
                        {model.year && (
                          <li>Année : {model.year}</li>
                        )}
                        {model.engine && (
                          <li>Moteur : {model.engine}</li>
                        )}
                        {model.power && (
                          <li>Puissance : {model.power} ch</li>
                        )}
                      </ul>

                      <span className="model-cta">
                        Voir les annonces →
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="hint">
                  Aucun modèle n’a encore été ajouté
                </p>
              )}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
