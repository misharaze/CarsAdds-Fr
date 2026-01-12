import React, { useState } from "react";
import "../../pages/CreateListingPage/CreateListingPage.scss";
import Button from "../../components/ui/Button/Button";

export default function StepBasic({ next, form, update }) {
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
      <h2 className="title">Informations principales</h2>

      <input
        placeholder="Marque"
        name="brand"
        value={local.brand}
        onChange={change}
      />
      <input
        placeholder="Modèle"
        name="model"
        value={local.model}
        onChange={change}
      />
      <input
        placeholder="Année de fabrication"
        name="year"
        type="number"
        value={local.year}
        onChange={change}
      />
      <input
        placeholder="Prix (€)"
        name="price"
        type="number"
        value={local.price}
        onChange={change}
      />

      <Button onClick={goNext} className="next-btn">
        Continuer →
      </Button>
    </div>
  );
}
