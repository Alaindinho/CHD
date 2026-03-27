import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/ResetPIN.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ButtonLoader from "./ButtonLoader";
import ApiResponseToast from "./ApiResponseToast";

export default function ResetPIN({ AccountToReset, closeModalResetPIN }) {
    const RefcloseModal = useRef(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);


    const handleResetPIN = (AccountToReset) => {
        setLoading(true);
        setTimeout(() => {
            axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/ResetCustomerPin/${AccountToReset.CustomerID}`, {
                withCredentials: true
            }).then(
                function (response) {
                    if (response.data.Status === 0) {
                        closeModalResetPIN();
                        setMessage(Response.data.Message);
                        setMessageType("success");

                    } else if (response.data.Status === 1) {
                        setMessage(Response.data.Message);
                        setMessageType("error");

                    } else if (response.data.Status === 2) {
                        setMessage(Response.data.Message);
                        setMessageType("error");

                    }else {
                        console.log(Response.data.Message);

                    }
                }
            ).finally(() => {
                setLoading(false);
            })
        }, 3000);

    }


    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalResetPIN();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlayResetPIN">

            <div className="modal-contentResetPIN" ref={RefcloseModal}>
                <div onClick={closeModalResetPIN} className="closeModalResetPIN"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="messageContent">
                    <p>Voulez-vous reinitialiser le PIN de ce client: {AccountToReset.CustomerPhone}?</p>
                </div>
                <span className="btn_ResetPINContent">

                    <button
                        disabled={loading}
                        style={{ cursor: loading ? "not-allowed" : "pointer" }}
                        className="btn_ResetPIN"
                        id="btn_ResetPIN"
                        onClick={() => handleResetPIN(AccountToReset)}
                    >
                        <div className="btn-content">
                            <span className="btn-text">
                                {!loading ? 'Réinitialiser' : 'Chargement'}
                            </span>
                            <span className="btn-loader">{loading && <ButtonLoader />}</span>
                        </div>
                    </button>

                    {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                    <button className="btn_ResetPIN" id="btn_cancel" onClick={closeModalResetPIN}>Annuler</button>
                </span>


            </div>
        </div>
    )
}