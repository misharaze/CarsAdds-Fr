import React, { useState } from "react";
import "../../pages/CreateListingPage/CreateListingPage.scss";
import Button from "../../components/ui/Button/Button";

export default function StepDescription({ next, prev, form, update }) {
  const [local, setLocal] = useState(form);

  const goNext = () => {
    update(local);
    next();
  };

  return (
    <div className="step-card">
      <h2 className="title">Description du véhicule</h2>

      <textarea
        name="description"
        placeholder="Description détaillée du véhicule"
        value={local.description}
        onChange={(e) =>
          setLocal({ ...local, description: e.target.value })
        }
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
