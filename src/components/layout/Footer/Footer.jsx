import React from "react";
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        {/* MARQUE */}
        <div className="footer__brand">
          <h3>CarPortal</h3>
          <p>
            Plateforme premium d’annonces automobiles.
            Fiable. Moderne. Pratique.
          </p>
        </div>

        {/* NAVIGATION */}
        <div className="footer__column">
          <h4>Navigation</h4>
          <a href="/">Accueil</a>
          <a href="/listings">Annonces</a>
          <a href="/brands">Catalogue des marques</a>
        </div>

        {/* SERVICES */}
        <div className="footer__column">
          <h4>Services</h4>
          <a href="/auth">Connexion</a>
          <a href="/profile">Profil</a>
          <a href="/">Support</a>
        </div>

        {/* CONTACT */}
        <div className="footer__column">
          <h4>Contact</h4>
          <a href="mailto:support@carportal.com">
            support@carportal.com
          </a>
          <div className="footer__socials">
            <span>●</span>
            <span>●</span>
            <span>●</span>
          </div>
        </div>
      </div>

      {/* BAS DE PAGE */}
      <div className="footer__bottom">
        <span>© 2025 CarPortal</span>
        <div className="footer__legal">
          <a href="/">Confidentialité</a>
          <a href="/">Conditions</a>
        </div>
      </div>
    </footer>
  );
}
