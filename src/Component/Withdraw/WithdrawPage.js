// src/pages/WithdrawPage.jsx
import React, { useState, useEffect, useRef } from 'react';
import '../../Style/Withdraw/WithdrawPage.css';
import WithdrawForm from './WithdrawForm';
import BalanceCard from './BalanceCard';
import TipsCard from './TipsCard';
import ConfirmModal from './ConfirmModal';
import Layout from '../Layout';
import ProductResult from '../ProductResult';
import { decryptData } from '../Decryptdata';
import { GetCustomerBalance } from '../CustomerBalance';

export default function WithdrawPage({ setProductItems, conditionItem, setConditionItem, productItems, source, querySearch, setQuerySearch, setProductDetail, setHideHeader2 }) {
    // état du solde (récupérable depuis ton backend)
    const [balance, setBalance] = useState(null);
    const RefWithdrawForm = useRef(null);

    // preview envoyée par le formulaire (affichée à droite)
    const [preview, setPreview] = useState({ Amount: null, method: null, destination: null });

    // payload confirmé (servira pour l'envoi final)
    const [confirmPayload, setConfirmPayload] = useState(null);

    // contrôle de la modal
    const [isModalOpen, setIsModalOpen] = useState(false);

    // envoi en cours
    const [isSubmitting, setIsSubmitting] = useState(false);
    const CustomerBalance = GetCustomerBalance();
    const customerSession = localStorage.getItem('customer');

    const [SessionCustomerID, setSessionCustomerID] = useState();
    const [IsSessionActive, setIsSessionActive] = useState(false);
    const [loading, setloading] = useState(false);

    React.useEffect(() => {
        if (customerSession) {
            setIsSessionActive(true);
            const customerSession1 = JSON.parse(customerSession);
            const SessionCustomerID = customerSession1.CustomerID;
            setSessionCustomerID(SessionCustomerID);
        } else {
            setIsSessionActive(false);
        }
    }, []);



    useEffect(() => {

        CustomerBalance(SessionCustomerID, setloading).then((data) => {

            if (data.Status === 0) {
                const encryptedDatas = data.Token;

                const decrypted = decryptData(encryptedDatas);
                if (decrypted) {
                    try {
                        const token = JSON.parse(decrypted);

                        setBalance(token);

                    } catch (e) {
                        console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                    }
                } else {
                    console.error("Erreur lors du déchiffrement");
                }


            } else {

            }
        });

    }, [RefWithdrawForm, SessionCustomerID]);

    // petite estimation des frais (même logique que la version HTML)
    function estimateFee(formData) {
        if (!formData.input.Amount) return 0;
        if (formData.input.method === 'visa' || formData.input.method === 'mastercard') {
            return Math.max(0.01 * formData.input.Amount, 1.5);
        }
        return 0.5; // mobile money flat
    }

    // appelé par le formulaire pour mettre à jour l'aperçu en temps réel
    function handlePreviewChange(nextPreview) {
        setPreview(nextPreview);
    }

    // appelé par le formulaire quand l'utilisateur clique "Vérifier & confirmer"
    function handleRequestConfirm(formData) {

        const fee = estimateFee(formData);
        setConfirmPayload({ ...formData, fee });
        setIsModalOpen(true);
    }

    // envoi final au backend
    async function handleConfirm() {
        if (!confirmPayload) return;
        setIsSubmitting(true);
        try {
            const res = await fetch('/api/withdraw.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(confirmPayload),
            });
            const json = await res.json();
            if (!res.ok) throw new Error(json.message || 'Erreur serveur');
            // mise à jour locale du solde (supposition simple)
            setBalance(prev => (typeof prev === 'number' ? prev - confirmPayload.amount - confirmPayload.fee : prev));
            setIsModalOpen(false);
            alert('Retrait envoyé avec succès.');
        } catch (err) {
            alert('Erreur lors du retrait : ' + err.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (isModalOpen) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [isModalOpen]);

    return (
        <Layout
            setProductItems={setProductItems}
            conditionItem={conditionItem}
            setQuerySearch={setQuerySearch}
            setProductDetail={setProductDetail}
            setHideHeader2={setHideHeader2}
            productItems={productItems}
        >
            {
                productItems ? (
                    <div className='categoryContent'>
                        <ProductResult
                            setConditionItem={setConditionItem}
                            setProductItems={setProductItems}
                            productItems={productItems}
                            source={source}
                            querySearch={querySearch}
                            setProductDetail={setProductDetail}
                            setHideHeader2={setHideHeader2}
                        />
                    </div>
                ) : (
                    <div className="withdraw-page">
                        <div className="page">
                            <section className="card left" ref={RefWithdrawForm}>
                                <WithdrawForm
                                    onPreview={handlePreviewChange}
                                    onRequestConfirm={handleRequestConfirm}
                                    availableBalance={balance}
                                    SessionCustomerID={SessionCustomerID}
                                    setloading={setloading}
                                />
                            </section>

                            <aside className="right">
                                <BalanceCard balance={balance} preview={preview} />
                                <TipsCard />
                            </aside>
                        </div>

                        <ConfirmModal
                            isOpen={isModalOpen}
                            data={confirmPayload}
                            onCancel={() => setIsModalOpen(false)}
                            onConfirm={handleConfirm}
                            isSubmitting={isSubmitting}
                        />
                    </div>
                )
            }
        </Layout>
    );
}
