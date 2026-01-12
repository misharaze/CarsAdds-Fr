import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./ListingDetailsPage.scss";
import CarHistoryCheck from "../../components/CarHistoryCheck/CarHistoryCheck";
import { API_URL } from "../../config/api";

export default function ListingDetailsPage() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const navigate = useNavigate();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    fetch(`${API_URL}/api/listings/${id}`)
      .then(res => res.json())
      .then(data => {
        // ✅ si aucune galerie — transformer une image en tableau
        data.images = data.images?.length ? data.images : [data.image];
        setCar(data);
      })
      .catch(console.error);
  }, [id]);

  if (!car) return <p className="loading">Chargement…</p>;

  const handleMessage = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Connectez-vous pour contacter le vendeur");
      return;
    }

    if (
      car.userId ===
      JSON.parse(atob(token.split(".")[1])).id
    ) {
      alert("Vous ne pouvez pas vous écrire à vous-même");
      return;
    }

    const res = await fetch(
      `${API_URL}/api/messages/start`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          listingId: car.id,
          text: "Bonjour ! Cette annonce m’intéresse."
        })
      }
    );

    const data = await res.json();

    if (!res.ok && !data.conversationId) {
      alert(data.error || "Erreur");
      return;
    }

    navigate(`/messages/${data.conversationId}`);
  };

  return (
    <div className="details fade-in">
      <div className="details__wrapper slide-up">
        {/* ✅ CARROUSEL GAUCHE */}
        <div className="details__image-card">
          <img
            src={car.images[activeImage]}
            alt={car.brand}
            className="main-image fade-scale"
          />

          {/* ✅ MINIATURES */}
          <div className="details__thumbs">
            {car.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt="miniature"
                className={
                  activeImage === i ? "active" : ""
                }
                onClick={() => setActiveImage(i)}
              />
            ))}
          </div>
        </div>

        {/* ✅ PARTIE DROITE */}
        <div className="details__info-card fade-right">
          <h1>
            {car.brand} {car.model}
          </h1>
          <p className="price">{car.price} €</p>

          <div className="details__specs">
            <div>
              <span>Année</span>
              {car.year}
            </div>
            <div>
              <span>Kilométrage</span>
              {car.mileage} km
            </div>
            <div>
              <span>VIN</span>
              {car.vin || "Non renseigné"}
            </div>
            <div>
              <span>Carburant</span>
              {car.fuelType}
            </div>
            <div>
              <span>Boîte</span>
              {car.gearbox}
            </div>
            <div>
              <span>Transmission</span>
              {car.drive}
            </div>
          </div>

          <div className="details__description">
            <h3>Description</h3>
            <p>{car.description}</p>
          </div>

          {car.vin && <CarHistoryCheck vin={car.vin} />}

          {/* ✅ ACTIONS */}
          <div className="details__actions">
            <button className="buy-btn">
              Acheter maintenant
            </button>

            <button
              className="message-btn"
              onClick={handleMessage}
            >
              Contacter le vendeur
            </button>

            <button className="save-btn">
              Ajouter aux favoris
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
