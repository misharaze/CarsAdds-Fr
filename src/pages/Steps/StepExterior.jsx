import React, { useState } from "react";
import "../../pages/CreateListingPage/CreateListingPage.scss";
import Button from "../../components/ui/Button/Button";

export default function StepExterior({ next, prev, form, update }) {
  const [local, setLocal] = useState(form);

  const change = (e) => {
    setLocal({ ...local, [e.target.name]: e.target.value });
  };

  const goNext = () => {
    update(local);
    next();
  };

  return (
    <div className="step-card">
      <h2 className="title">Extérieur</h2>

      <input
        name="color"
        placeholder="Couleur"
        value={local.color}
        onChange={change}
      />
      <input
        name="condition"
        placeholder="État"
        value={local.condition}
        onChange={change}
      />
      <input
        name="vin"
        placeholder="Numéro VIN"
        value={local.vin}
        onChange={change}
      />

      <div className="nav-buttons">
        <Button onClick={prev}>← Retour</Button>
        <Button onClick={goNext} className="next-btn">
          Continuer →
        </Button>
      </div>
    </div>
  );
}
