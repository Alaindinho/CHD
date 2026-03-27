// src/components/ConfirmModal.jsx

export default function ConfirmModal({ isOpen, data, onCancel = () => { }, onConfirm = () => { }, isSubmitting = false }) {
  if (!isOpen || !data) return null;
  console.log('data', data.IsValidPIN);


  return (
    <div className="modal-backdrop" onClick={onCancel}>

      <div className={data.IsValidPIN ? "modal":"modalPinFailure"} onClick={e => e.stopPropagation()}>
        {data.IsValidPIN ?
          <div>
            <h3>Confirmer le retrait</h3>
            <div className="row"><div className="muted">Montant</div><div>{parseFloat(data.input.Amount).toFixed(2)} $</div></div>
            <div className="row"><div className="muted">Moyen</div><div>{(data.input.method || '—').toUpperCase()}</div></div>
            <div className="row"><div className="muted">Destination</div><div>{data.input.destination}</div></div>
            <div className="row"><div className="muted">Frais estimés</div><div>{(data.fee || 0).toFixed(2)} $</div></div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
              <button className="btn btn-ghost" onClick={onCancel} disabled={isSubmitting}>Annuler</button>
              <button className="btn btn-primary" onClick={onConfirm} disabled={isSubmitting}>
                {isSubmitting ? 'Envoi...' : 'Confirmer & Envoyer'}
              </button>
            </div>

          </div> :
          <div>
            <h3>PIN Incorrect</h3>
            <div className="row"><div className="muted">Vérifier votre PIN puis reessayé</div></div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
              <button className="btn btn-ghost1" onClick={onCancel} disabled={isSubmitting}>OK</button>
            </div>
          </div>}
      </div>
    </div>
  );
}
