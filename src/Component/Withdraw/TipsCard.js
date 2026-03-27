// src/components/TipsCard.jsx
import React from 'react';

export default function TipsCard() {
  return (
    <div className="card tips-card">
      <div style={{fontWeight:700, marginBottom:6}}>Conseils</div>
      <div className="muted">
        • Vérifie le numéro ou le compte avant de confirmer.<br />
        • Pour VISA/MASTERCARD, renseigne le numéro ou IBAN exact.<br />
        • Les retraits mobile money (MTN/ORANGE) sont souvent instantanés.
      </div>
    </div>
  );
}
