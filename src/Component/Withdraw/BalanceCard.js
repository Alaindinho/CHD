// src/components/BalanceCard.jsx
export default function BalanceCard({ balance, preview = {} }) {

  return (
    <div className="card balance-card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <div className="mini">Solde disponible</div>
          <div className="balance-amount">{balance == null ? '—' : balance+ ' USD'}</div>
        </div>
      </div>

      <hr style={{margin:'12px 0', border:'none', borderTop:'1px solid rgba(0,0,0,0.06)'}} />

      <div className="preview">
        <div><strong>Aperçu du retrait</strong></div>
        <div>Méthode: {preview.method || '—'}</div>
        <div>Montant: {preview.Amount ? preview.Amount+ ' $' : '—'}</div>
        <div>Destination: {preview.destination || '—'}</div>
      </div>
    </div>
  );
}
