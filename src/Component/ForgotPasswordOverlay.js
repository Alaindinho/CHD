// ForgotPasswordOverlay.jsx
// Usage: import ForgotPasswordOverlay from './ForgotPasswordOverlay';
// <ForgotPasswordOverlay open={isOpen} onClose={() => setIsOpen(false)} onSendEmail={handleEmail} onSendWhatsApp={handleWhatsApp} />
// Copy the CSS below into ForgotPasswordOverlay.css and import it in your app: import './ForgotPasswordOverlay.css';

import React, { useEffect, useRef, useState } from 'react';
import '../Style/ForgotPasswordOverlay.css';
import { decryptData } from './Decryptdata';
import axios from 'axios';

export default function ForgotPasswordOverlay({ open, onClose, onSendEmail, onSendWhatsApp }) {
  const [method, setMethod] = useState('email'); // 'email' or 'whatsapp'
  const [target, setTarget] = useState(); // 'email' or 'whatsapp'
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState('idle'); // idle|sending|sent|error
  const modalRef = useRef(null);
  const [confirming, setConfirming] = useState(false);
  const [sponsorID, setSponsorID] = useState();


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
    if (!validate()) return;

    //recuperer le numero de telephone ou le mail sur lequel la notification sera envoyé

    axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/CheckCustomerExist_ForgetPassword/${method}/${value}`, {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          setConfirming(true); // Affiche le message de confirmation
          console.log('Response.data.Token', Response.data.Token);
          
          setSponsorID(Response.data.Token);

        } else {
          if (method === 'email') {
            setError('L\'email n\'existe pas.');

          } else {
            setError('Le numéro de téléphone n\'existe pas.');
          }
        }

      });



  };


  function handleSend(e) {
    e?.preventDefault();
    // if (!validate()) return;
    setStatus('sending');


    //recuperer le numero de telephone ou le mail sur lequel la notification sera envoyé

    axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/sendNotif_ForgetPassword/${method}/${sponsorID}/`, {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          console.log(decrypted);

          if (decrypted) {
            try {

              const token = JSON.parse(decrypted);
              // const token = JSON.parse(tokenfirst);

              setTarget(token);

            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
        }
      });


  //   try {
  //     if (method === 'email') {
  //       if (onSendEmail) await onSendEmail(value);
  //       else await fakeApiSend('email', value);
  //     } else {
  //       if (onSendWhatsApp) await onSendWhatsApp(value);
  //       else await fakeApiSend('whatsapp', value);
  //     }
  //     setStatus('sent');
  //   } catch (err) {
  //     console.error(err);
  //     setStatus('error');
  //     setError('Une erreur est survenue. Veuillez réessayer.');
  //   }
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

  // utils/maskData.js

  // Masquer les caractères d'un email
  function maskEmail(email) {
    if (!email || !email.includes('@')) return email;

    const [user, domain] = email.split('@');

    if (user.length <= 2) {
      return user[0] + '***@' + domain;
    }
    return user[0] + '***' + user[user.length - 1] + '@' + domain;
  }

  // Masquer les caractères d'un numéro de téléphone
  function maskPhone(phone) {
    if (!phone) return "";
    // if (!phone) return phone.toString();

    const str = phone.toString();
    if (str.length <= 5) {
      return str[0] + '**' + str[str.length - 1];
    }

    const visibleStart = str.slice(0, 3); // ex: 699
    const visibleEnd = str.slice(-3);     // ex: 456
    const hidden = '*'.repeat(str.length - 6); // masque le reste

    return visibleStart + hidden + visibleEnd;
  }


  return (
    <div className="fpo-backdrop" role="dialog" aria-modal="true" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className="fpo-card" ref={modalRef}>
        <button className="fpo-close" onClick={() => onClose?.()}>&times;</button>

        <header className="fpo-header">
          <h2>Mot de passe oublié</h2>
          <p className="fpo-sub">Recevez un lien de réinitialisation par {method === 'email' ? 'email' : 'WhatsApp'}</p>
        </header>

        {confirming ? (
          <div className="confirmation-message">
            <p>Vous allez recevoir le nouveau mot de passe via :</p>
            <strong>{method === 'email' ? maskEmail(target) : maskPhone(target)}</strong>
            <div className="confirmation-buttons">
              <button className="fpo-btn fpo-primary" onClick={handleSend}>Envoyer</button>
              <button className="fpo-btn" onClick={() => setConfirming(false)}>Retour</button>
            </div>
          </div>
        ) : (
          <div>
            <div className="fpo-form" >
              <div className="fpo-methods">
                <button type="button" className={`fpo-method ${method === 'email' ? 'active' : ''}`} onClick={() => setMethod('email')}>Email</button>
                <button type="button" className={`fpo-method ${method === 'whatsapp' ? 'active' : ''}`} onClick={() => setMethod('whatsapp')}>WhatsApp</button>
              </div>

              <label className="fpo-label">
                {method === 'email' ? 'Adresse email' : 'Numéro WhatsApp'}
                <input
                  type={method === 'email' ? 'email' : 'tel'}
                  placeholder={method === 'email' ? 'votre@exemple.com' : '6XX XXX XXX'}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  required
                />
              </label>

              {error && <div className="fpo-error">{error}</div>}

              <div className="fpo-actions">
                <button type="button" className="fpo-btn fpo-primary" onClick={handleValidate}>Valider</button>
                <button type="button" className="fpo-btn" onClick={() => onClose?.()}>Annuler</button>
              </div>
            </div>
          </div>

        )}

        {status === 'sent' && <p className="fpo-success">Lien envoyé avec succès. Vérifiez votre {method === 'email' ? 'boîte mail' : 'WhatsApp'}.</p>}
      </div>
    </div>
  )
}
