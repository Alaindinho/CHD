import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../Style/AlertMessage.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";


export default function AlertMessage({ closeModalAlertMessage }) {
    const RefcloseModal = useRef(null);
    const navigate = useNavigate();


    const handleConnect = () => {
        console.log('ok');
        closeModalAlertMessage();
        navigate("/Login");
    }

    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target) && !event.target.closest(".btn_Alert_login") && !event.target.closest(".btn_close")) {
            closeModalAlertMessage();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlayAlert">

            <div className="modal-contentAlert" ref={RefcloseModal}>
                <div onClick={closeModalAlertMessage} className="closeModalAlert"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="messageContent">
                    <p>Veuillez vous connecter</p>
                </div>
                <span className="btn_AlertContent">
                    <button className="btn_Alert_login" id="btn_Alert_login" onClick={(e) => {
                        e.stopPropagation(); // stoppe la remontée du clic
                        handleConnect();
                    }}>Connexion</button>

                    <button className="btn_close" id="btn_close" onClick={(e) => {
                        e.stopPropagation();
                        closeModalAlertMessage();
                    }}>Fermer</button>
                </span>


            </div>
        </div>
    )
}