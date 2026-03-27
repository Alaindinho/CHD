// src/components/WithdrawForm.jsx
import React, { useState, useEffect } from 'react';
import '../../Style/Withdraw/WithdrawForm.css';
import mtnlogo from "../../Assetes/MTN.jpeg";
import Orangelogo from "../../Assetes/orangemoney.png";
import visacard from "../../Assetes/visacard.png";
import mastercard from "../../Assetes/mastercard.png";
import { ControlPIN } from '../CheckIsValidPIN';
import { decryptData } from '../Decryptdata';
import { encryptData } from '../EncryptDatas';

export default function WithdrawForm({ onPreview = () => { }, onRequestConfirm = () => { }, availableBalance = null, SessionCustomerID = null, setloading }) {
    const [input, setInput] = useState({
        Amount: '',
        method: '',
        destination: '',
        pin: ''
    });
    const [ShowAlertMessages, setShowAlertMessages] = useState(0);
    const CheckIsValidPIN = ControlPIN();

    // envoie un aperçu au parent à chaque changement utile
    useEffect(() => {

        onPreview(input);
    }, [input]);//onPreview

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        setInput(prev => ({ ...prev, [name]: value }));

        // Si l'alerte actuelle concerne le champ destination (code 3), on la retire
        if (ShowAlertMessages === 1 && value.trim() !== "") {
            setShowAlertMessages(0);
        } else if (ShowAlertMessages === 2 && value.trim() !== "") {
            setShowAlertMessages(0);
        } else if (ShowAlertMessages === 3 && value.trim() !== "") {
            setShowAlertMessages(0);
        } else if (ShowAlertMessages === 4 && value.trim() !== "") {
            setShowAlertMessages(0);
        }else if (ShowAlertMessages === 5 && value.trim() !== "") {
            setShowAlertMessages(0);
        }
    };


    function handleSubmit(e) {
        e.preventDefault();
        const amt = parseFloat(input.Amount);
        const Pin = input.pin.trim();

        if (!amt || amt <= 0) return setShowAlertMessages(1);

        if (amt > parseFloat(availableBalance)) return setShowAlertMessages(5);

        if (!input.method) return setShowAlertMessages(2);
        if (!input.destination.trim()) return setShowAlertMessages(3);
        if (!Pin) return setShowAlertMessages(4);

        const Data = {
            "CustomerID": SessionCustomerID,
            "CustomerPIN": Pin
        };
        const EncryptData = encryptData(Data);

        //CheckIsValidPIN function
        CheckIsValidPIN(EncryptData, setloading).then((data) => {

            if (data.Status === 0) {
                onRequestConfirm({ input, IsValidPIN: true });
            } else {
                onRequestConfirm({ input, IsValidPIN: false });
            }

        });


    }

    function handleReset() {
        setInput([]);
        // onPreview(input);
    }

    return (
        <div>
            <form className="withdraw-form" onSubmit={handleSubmit}>
                <h1 className='widraw-title'>Retrait de fonds</h1>
                <p className="lead">Retire tes gains — sélectionne le moyen et confirme.</p>

                <div className="form-row">
                    <div className="form-group">
                        <label>Montant (USD)</label>
                        <input type="number" min="1" step="0.01" value={input.Amount || ''} onChange={handleChange} placeholder="Ex: 100.00" name='Amount' />
                        <div className="small">Solde disponible: <strong>{availableBalance == null ? '—' : availableBalance + ' $'}</strong></div>
                        {ShowAlertMessages === 1 && <span className='alertMessages'>Saisis un montant valide.</span>}
                        {ShowAlertMessages === 5 && <span className='alertMessages'>Solde insuffisant.</span>}
                    </div>

                    <div className="form-group">
                        <label>Moyen de paiement</label>
                        <select value={input.method || ''} onChange={(e) => handleChange(e)} name='method'>
                            <option value="">-- Choisir --</option>
                            <option value="mtn">MTN</option>
                            <option value="orange">ORANGE</option>
                            <option value="visa">VISA</option>
                            <option value="mastercard">MASTERCARD</option>
                        </select>
                        {ShowAlertMessages === 2 && <span className='alertMessages'>Choisis un moyen de paiement.</span>}
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Numéro/Compte de destination</label>
                        <input type="text" value={input.destination || ''} onChange={(e) => handleChange(e)} placeholder="Ex: 699123456 ou IBAN" name='destination' />
                        <div className="small">Saisis le numéro mobile (MTN/ORANGE) ou le numéro de compte/card selon le moyen.</div>
                        {ShowAlertMessages === 3 && <span className='alertMessages'>Renseigne la destination.</span>}
                    </div>

                    <div className="form-group">
                        <label>Code PIN / Mot de passe</label>
                        <input type="password" value={input.pin || ''} onChange={(e) => handleChange(e)} placeholder="••••••" name='pin' />
                        <div className="small">Ton code CHD pour valider les retraits.</div>
                        {ShowAlertMessages === 4 && <span className='alertMessages'>Saisis ton code PIN.</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group" style={{ flex: 1 }}>
                        <label>Note (optionnel)</label>
                        <textarea rows="2" value={input.note || ''} onChange={(e) => handleChange(e)} placeholder="Motif du retrait, instructions..." name='note'></textarea>
                    </div>
                </div>

                <div className="actions">
                    <button type="submit" className="btn btn-primary"><span className='confirmer'>Vérifier & confirmer</span></button>
                    <button type="button" className="btn btn-ghost" onClick={handleReset}><span className='confirmer'>Réinitialiser</span></button>
                </div>
            </form>
            <div className="content-payment-Method">
                <h2>Passerelles de paiement sécurisées</h2>
                <img src={mtnlogo} alt="Mobile money"></img>
                <img src={Orangelogo} alt="Orange money"></img>
                <img src={mastercard} alt="Master Card"></img>
                <img src={visacard} alt="visa Card"></img>
            </div>
        </div>

    );
}
