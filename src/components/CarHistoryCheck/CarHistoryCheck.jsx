import React, { useState } from "react";
import "./CarhistoryCheck.scss";

export default function CarHistoryCheck({ vin }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const checkHistory = async () => {
    setLoading(true);
    setResult(null);
    try {
      // Ici sera appelé un vrai API de vérification de l'historique du véhicule par VIN
      // Exemple avec des données simulées :
      await new Promise(res => setTimeout(res, 1000)); // simulation de requête
      setResult({
        mileageCheck: "Kilométrage vérifié : 74 000 km",
        accidents: "Aucun accident détecté",
        serviceHistory: "Historique d’entretien disponible"
      });
    } catch (err) {
      setResult({ error: "Erreur lors de la vérification de l’historique" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="car-history-check">
      <button onClick={checkHistory} disabled={loading}>
        {loading ? "Vérification..." : "Vérifier l’historique du véhicule"}
      </button>

      {result && (
        <div className="car-history-check__result">
          {result.error ? (
            <p>{result.error}</p>
          ) : (
            <>
              <p>{result.mileageCheck}</p>
              <p>{result.accidents}</p>
              <p>{result.serviceHistory}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
