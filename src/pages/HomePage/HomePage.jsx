import React, { useEffect, useState } from "react";
import "./HomePage.scss";
import Button from "../../components/ui/Button/Button";
import Card from "../../components/Card/Card";
import RecommendedSlider from "../../components/RecommendedSlider/RecommendedSlider";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config/api";

export default function HomePage() {
  const [latestListings, setLatestListings] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /* =========================
     DERNIÈRES ANNONCES
  ========================== */
  useEffect(() => {
    setLoading(true);

    fetch(`${API_URL}/api/listings?limit=4&page=1`)
      .then(res => res.json())
      .then(data => {
        setLatestListings(data.items || []);
      })
      .catch(err => {
        console.error("Erreur lors du chargement des annonces", err);
      })
      .finally(() => setLoading(false));
  }, []);

  /* =========================
     MARQUES POPULAIRES
  ========================== */
  useEffect(() => {
    fetch(`${API_URL}/api/brands`)
      .then(res => res.json())
      .then(data => {
        setBrands(Array.isArray(data) ? data : []);
      })
      .catch(err => {
        console.error("Erreur lors du chargement des marques", err);
      });
  }, []);

  return (
    <div className="home">
      {/* ✅ HERO */}
      <section className="home__hero fade-in">
        <div className="home__hero-overlay">
          <h1>CarPortal</h1>
          <p>
            Plateforme premium d’annonces automobiles.
            Uniquement des véhicules vérifiés.
          </p>

          <div className="home__cta">
            <button
              className="cta-btn cta-btn--primary"
              onClick={() => navigate("/contact")}
            >
              Demander une consultation
            </button>

            <button
              className="cta-btn cta-btn--glass"
              onClick={() => navigate("/listings")}
            >
              Voir les véhicules →
            </button>
          </div>
        </div>
      </section>

      {/* ✅ DERNIÈRES ARRIVÉES */}
      <section className="home__latest fade-up">
        <h2>Dernières arrivées</h2>

        <div className="home__latest-grid">
          {loading && <p>Chargement…</p>}

          {!loading && latestListings.length === 0 && (
            <p>Aucune annonce pour le moment</p>
          )}

          {!loading &&
            latestListings.map(car => (
              <Card
                key={car.id}
                id={car.id}
                title={`${car.brand} ${car.model}`}
                price={car.price}
                year={car.year}
                mileage={car.mileage}
                image={car.image}
                fuelType={car.fuelType}
                gearbox={car.gearbox}
                drive={car.drive}
                isNew={car.isNew}
                isTop={car.isTop}
              />
            ))}
        </div>
      </section>

      {/* ✅ SERVICES */}
      <section className="home__info fade-up">
        <h2>
          Chez nous, vous pouvez faire plus que simplement acheter un véhicule
        </h2>

        <div className="home__info-grid">
          <div className="home__info-card">
            <h3>Diagnostic</h3>
            <p>Contrôle complet du véhicule avant l’achat</p>
          </div>

          <div className="home__info-card">
            <h3>Rachat</h3>
            <p>Rachat rapide de véhicules le jour même</p>
          </div>

          <div className="home__info-card">
            <h3>Vente</h3>
            <p>
              Vente en dépôt avec publicité et accompagnement
            </p>
          </div>
        </div>

        <Button variant="primary">
          Demander une consultation
        </Button>
      </section>

      {/* ✅ MARQUES */}
      <section className="home__brands fade-up">
        <h2>Marques populaires</h2>

        <div className="home__brands-grid">
          {brands.map((brand, i) => (
            <Button key={i} variant="outlined">
              {brand.name}
            </Button>
          ))}
        </div>
      </section>

      {/* ✅ RECOMMANDATIONS */}
      <RecommendedSlider />
    </div>
  );
}
