// ForgotPasswordOverlay.jsx
// Usage: import ForgotPasswordOverlay from './ForgotPasswordOverlay';
// <ForgotPasswordOverlay open={isOpen} onClose={() => setIsOpen(false)} onSendEmail={handleEmail} onSendWhatsApp={handleWhatsApp} />
// Copy the CSS below into ForgotPasswordOverlay.css and import it in your app: import './ForgotPasswordOverlay.css';

import React, { useEffect, useRef, useState } from 'react';
import '../Style/ForgotPasswordOverlay.css';

export default function ForgotPasswordOverlay({ open, onClose, onSendEmail, onSendWhatsApp }) {
  const [method, setMethod] = useState('email'); // 'email' or 'whatsapp'
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle|sending|sent|error
  const modalRef = useRef(null);
  const [confirming, setConfirming] = useState(false);


  useEffect(() => {
    if (open) {
      setValue('');
      setError('');
      setStatus('idle');
      // lock scroll
      document.body.style.overflow = 'hidden';
      // focus first input
      setTimeout(() => modalRef.current?.querySelector('input')?.focus(), 50);
    } else {
      document.body.style.overflow = '';
    }
    return () => (document.body.style.overflow = '');
  }, [open]);

  // simple validators
  function validate() {
    setError('');
    if (method === 'email') {
      if (!value || !/^\S+@\S+\.\S+$/.test(value)) {
        setError('Veuillez entrer un email valide.');
        return false;
      }
    } else {
      // phone (very permissive)
      if (!value || !/^[0-9 +()-]{6,20}$/.test(value)) {
        setError('Veuillez entrer un numéro de téléphone valide.');
        return false;
      }
    }
    return true;
  }

  const handleValidate = () => {
    console.log("validate()",  validate());
    
 if (!validate()) return;
  setConfirming(true); // Affiche le message de confirmation
};


  async function handleSend(e) {
    e?.preventDefault();
    // if (!validate()) return;
    setStatus('sending');
    try {
      if (method === 'email') {
        if (onSendEmail) await onSendEmail(value);
        else await fakeApiSend('email', value);
      } else {
        if (onSendWhatsApp) await onSendWhatsApp(value);
        else await fakeApiSend('whatsapp', value);
      }
      setStatus('sent');
    } catch (err) {
      console.error(err);
      setStatus('error');
      setError('Une erreur est survenue. Veuillez réessayer.');
    }
  }

  // simple fake API to demonstrate behavior
  function fakeApiSend(channel, dest) {
    return new Promise((res, rej) => {
      setTimeout(() => {
        // simulate success most of time
        Math.random() > 0.12 ? res() : rej(new Error('failed'));
      }, 900);
    });
  }

  if (!open) return null;

  return (
    <div className="fpo-backdrop" role="dialog" aria-modal="true" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className="fpo-card" ref={modalRef} onKeyDown={(e) => { if (e.key === 'Escape') onClose?.(); }}>
        <button className="fpo-close" aria-label="Fermer" onClick={() => onClose?.()}>&times;</button>
        {confirming ? (
          // Ton bloc de confirmation
          <div className="confirmation-message">
            <p>
              Vous allez recevoir le nouveau mot de passe via {method === 'email' ? 'adresse email' : 'numéro WhatsApp'} :
            </p>
            <strong>{value}</strong>
            <div className="confirmation-buttons">
              <button onClick={handleSend}>Confirmer l’envoi</button>
              <button onClick={() => setConfirming(false)}>Annuler</button>
            </div>
          </div>
        ) : (
          <div>
            <header className="fpo-header">
              <h2>Mot de passe oublié</h2>
              <p className="fpo-sub">Recevez un lien de réinitialisation par email ou WhatsApp</p>
            </header>

            <form className="fpo-form" onSubmit={(e) => { e.preventDefault(); handleValidate(); }}>
              <div className="fpo-methods" role="tablist" aria-label="Méthode d'envoi">
                <button type="button" className={`fpo-method ${method === 'email' ? 'active' : ''}`} onClick={() => setMethod('email')} aria-pressed={method === 'email'}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11A2.5 2.5 0 0 1 19.5 20h-15A2.5 2.5 0 0 1 2 17.5v-11zM4.5 6L12 11l7.5-5H4.5z" /></svg>
                  Email
                </button>

                <button type="button" className={`fpo-method ${method === 'whatsapp' ? 'active' : ''}`} onClick={() => setMethod('whatsapp')} aria-pressed={method === 'whatsapp'}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20.5 3.5A10 10 0 1 0 12 22l-1.2.3 1.4-4.1A9.8 9.8 0 0 0 22 6.5 10 10 0 0 0 20.5 3.5zM12 19.2a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4z" /></svg>
                  WhatsApp
                </button>
              </div>

              <label className="fpo-label">
                {method === 'email' ? 'Adresse email' : 'Numéro WhatsApp'}
                <input
                  type={method === 'email' ? 'email' : 'tel'}
                  placeholder={method === 'email' ? 'votre@exemple.com' : '+237 6XX XXX XXX'}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  disabled={status === 'sending' || status === 'sent'}
                  required
                />
              </label>

              {error && <div className="fpo-error" role="alert">{error}</div>}

              <div className="fpo-actions">
                <button className="fpo-btn fpo-primary" type="submit" disabled={status === 'sending' || status === 'sent'}>
                  {status === 'sending' ? 'Envoi...' : status === 'sent' ? 'Envoyé ✓' : `Envoyer via ${method === 'email' ? 'Email' : 'WhatsApp'}`}
                </button>

                <button type="button" className="fpo-btn" onClick={() => { setMethod(method === 'email' ? 'whatsapp' : 'email'); }}>
                  Basculer vers {method === 'email' ? 'WhatsApp' : 'Email'}
                </button>
              </div>

              {status === 'sent' && <p className="fpo-success">Un message a été envoyé. Vérifiez {method === 'email' ? "votre boîte mail" : "WhatsApp"}.</p>}
            </form>
            <footer className="fpo-foot">
              <button className="fpo-link" type="button" onClick={() => { onClose?.(); }}>Retour à la connexion</button>
            </footer>
          </div>
        )}
      </div>
    </div>
  );
}
