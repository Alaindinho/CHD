import React, { useState } from "react";
import "../Style/FAQ.css";
import Layout from "./Layout";
import ProductResult from "./ProductResult";

const FAQData = [
    {
        question: "Comment créer un compte sur Cecile Horizon Digit ?",
        answer: "Cliquez sur 'S’inscrire', remplissez le formulaire et validez. Vous recevrez un email de confirmation."
    },
    {
        question: "Comment obtenir mon code boutique (matricule) ?",
        answer: "Après votre première commande d’au moins 46$, votre code boutique sera automatiquement généré."
    },
    {
        question: "Quels moyens de paiement acceptez-vous ?",
        answer: "Nous acceptons My-CoolPay, Mobile Money (MTN, Orange) et les paiements par carte bancaire."
    },
    {
        question: "Comment fonctionne le système de parrainage CHD ?",
        answer: "Invitez vos proches avec votre code boutique. Chaque fois que vous avez 1 filleul à gauche et 1 filleul à droite, vous recevez une commission de 8$."
    },
    {
        question: "Comment contacter le service client CHD ?",
        answer: "Vous pouvez nous écrire via le formulaire de contact du site ou par email à support@cecilehorizondigit.com."
    }
];

export default function FAQ({ setProductItems, conditionItem, setConditionItem, productItems, source, querySearch, setQuerySearch, setProductDetail, setHideHeader2 }) {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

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
                    <div className="faq-container">
                        <h1 className="faq-title">FAQ – Cecile Horizon Digit</h1>
                        <p className="faq-intro">Retrouvez ici les réponses aux questions les plus fréquentes.</p>
                        <div className="faq-list">
                            {FAQData.map((item, index) => (
                                <div key={index} className={`faq-item ${activeIndex === index ? "active" : ""}`}>
                                    <div className="faq-question" onClick={() => toggleFAQ(index)}>
                                        {item.question}
                                        <span className="faq-icon">{activeIndex === index ? "-" : "+"}</span>
                                    </div>
                                    {activeIndex === index && <div className="faq-answer">{item.answer}</div>}
                                </div>
                            ))}
                        </div>
                    </div>)}
        </Layout>



    );
}
