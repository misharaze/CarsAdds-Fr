import React, { useEffect, useState } from "react";
import Card from "../../components/Card/Card";
import "./FavoritesPage.scss";
import { API_URL } from "../../config/api";

export default function FavoritesPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(`${API_URL}/api/favorites`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setItems(data || []))
      .catch(console.error);
  }, []);

  return (
    <section className="favorites">
      <header className="favorites__header">
        <h1>Véhicules favoris</h1>
        <p>Les véhicules que vous avez ajoutés à vos favoris</p>
      </header>

      {items.length === 0 && (
        <div className="favorites__empty">
          <p>Il n’y a encore rien ici</p>
        </div>
      )}

      <div className="favorites__grid">
        {items.map(f => (
          <Card
            key={f.Listing.id}
            id={f.Listing.id}
            title={`${f.Listing.brand} ${f.Listing.model}`}
            price={f.Listing.price}
            year={f.Listing.year}
            mileage={f.Listing.mileage}
            image={f.Listing.image}
            fuelType={f.Listing.fuelType}
            gearbox={f.Listing.gearbox}
            drive={f.Listing.drive}
            compact // 👈 indicateur important
          />
        ))}
      </div>
    </section>
  );
}
