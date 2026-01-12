import React from "react";
import "./ContactPage.scss";

export default function ContactPage() {
  return (
    <div className="contact">
      <div className="contact__container">
        <h1>Demander une consultation</h1>
        <p>
          Laissez une demande — nous vous contacterons
          et vous aiderons à trouver le meilleur véhicule
        </p>

        <form className="contact__form">
          <input type="text" placeholder="Votre nom" />
          <input type="tel" placeholder="Téléphone" />
          <input
            type="email"
            placeholder="Email (facultatif)"
          />
          <textarea
            placeholder="Commentaire ou souhaits"
            rows="4"
          />

          <button type="submit">
            Envoyer la demande
          </button>
        </form>
      </div>
    </div>
  );
}
