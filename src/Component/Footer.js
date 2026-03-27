import { faFacebookF, faInstagram, faTwitter, faWhatsapp, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import mtnlogo from "../Assetes/MTN.jpeg";
import Orangelogo from "../Assetes/orangemoney.png";
import visacard from "../Assetes/visacard.png";
import mastercard from "../Assetes/mastercard.png";
import logo from "../Assetes/logo.png";
import "../Style/Footer.css";
import useSession from "./UseSession";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AlertMessage from './AlertMessage';





function Footer() {

    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);
    const navigate = useNavigate();

    const handleStateNowClick = () => {
        console.log('isSessionActive', isSessionActive);

        if (!isSessionActive) {
            setShowAlertMessage(true);
        } else {
            navigate("/StepProgress");
        }
    };


    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (ShowAlertMessage) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [ShowAlertMessage]);

    return (
        <div className="Footer">
            <div className="contact">
                <div className="contact-inter">
                    <div className="customer-service-title">
                        <span>Service client</span>
                    </div>
                    <div className="content-assistance">
                        <div className="customer-service-main">
                            <div className="logo">
                                <FontAwesomeIcon icon={faEnvelope}></FontAwesomeIcon>
                            </div>
                            <div className="customer-service">
                                <h1>Par Mail</h1>
                                <span>alainkouam357@gmail.com</span>
                            </div>
                        </div>
                        <div className="customer-service-main">
                            <div className="logo">
                                <FontAwesomeIcon icon={faPhone}></FontAwesomeIcon>
                            </div>
                            <div className="customer-service">
                                <h1>Par Appel</h1>
                                <span>+237 655 355 485/+237 650 911 819</span>
                            </div>
                        </div>
                        <div className="customer-service-main">
                            <div className="logo">
                                <FontAwesomeIcon icon={faWhatsapp}></FontAwesomeIcon>
                            </div>
                            <div className="customer-service">
                                <h1>Par WhatsApp</h1>
                                <span>+237 655 355 485/+237 650 911 819</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="content-button">
                    <button className="contact-us-btn"><span> Contactez nous</span></button>
                </div>
            </div>
            <div className="footer-body">
                <div className="footer-group">
                    <img src={logo} alt="logo" className="CHD-logo"></img>
                    <h1>Suivez nous</h1>
                    <ul>
                        <li className="followicon-content"><FontAwesomeIcon icon={faFacebookF} className="followicon"></FontAwesomeIcon><span>Suivez-nous sur Facebook</span></li>
                        <li className="followicon-content"><FontAwesomeIcon icon={faTwitter} className="followicon"></FontAwesomeIcon><span>Suivez-nous sur Twitter</span></li>
                        <li className="followicon-content"><FontAwesomeIcon icon={faInstagram} className="followicon"></FontAwesomeIcon><span>Suivez-nous sur Instagram</span></li>
                        <li className="followicon-content"><FontAwesomeIcon icon={faYoutube} className="followicon"></FontAwesomeIcon><span>Suivez-nous sur Youtube</span></li>
                    </ul>

                </div>
                <div className="footer-group">
                    <h1>A propos de nous</h1>
                    <ul>
                        <li>A propos</li>
                        <li>Politique de confidentialité</li>
                        <li>FAQ</li>
                        <li>Terms & Conditions</li>
                        <li>Support Technique</li>
                    </ul>
                </div>
                <div className="footer-group">
                    <h1>Mon compte</h1>
                    <ul>
                        <li>Se connecter</li>
                        <li>Panier</li>
                        <li>Aide</li>
                        <li>Acheter chez nous</li>
                    </ul>
                </div>
                <div className="footer-group">
                    <div className="make-money-step">
                        <h1>Comment gagner de l'argent</h1>
                        <ul>
                            <li>Creer un compte</li>
                            <li>Effectuer un achat</li>
                            <li>Construire ton équipe</li>
                            <li>Perçois tes gains</li>
                        </ul>
                        <button onClick={handleStateNowClick}><span>Commencer Maintenant</span></button>
                    </div>

                    <div className="content-payment">
                        <h2>Passerelles de paiement sécurisées</h2>
                        <span className="paymentIMG">
                            <img src={mtnlogo} alt="Mobile money"></img>
                            <img src={Orangelogo} alt="Orange money"></img>
                            <img src={mastercard} alt="Master Card"></img>
                            <img src={visacard} alt="visa Card"></img>
                        </span>

                    </div>

                </div>

            </div>
            <div className="footer-footer">
                <span>
                    © 2023 Copyright
                </span>
            </div>
            {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
        </div>
    )
}
export default Footer;