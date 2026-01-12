import React, { useState } from "react";
import "../../pages/CreateListingPage/CreateListingPage.scss";
import Button from "../../components/ui/Button/Button";

export default function StepSpecs({ next, prev, form, update }) {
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
      <h2 className="title">Caractéristiques du véhicule</h2>

      <input
        name="mileage"
        type="number"
        placeholder="Kilométrage (km)"
        value={local.mileage}
        onChange={change}
      />
      <input
        name="engineVolume"
        placeholder="Cylindrée du moteur"
        value={local.engineVolume}
        onChange={change}
      />
      <input
        name="power"
        placeholder="Puissance (ch)"
        value={local.power}
        onChange={change}
      />
      <input
        name="fuelType"
        placeholder="Type de carburant"
        value={local.fuelType}
        onChange={change}
      />
      <input
        name="gearbox"
        placeholder="Boîte de vitesses"
        value={local.gearbox}
        onChange={change}
      />
      <input
        name="drive"
        placeholder="Transmission"
        value={local.drive}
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
