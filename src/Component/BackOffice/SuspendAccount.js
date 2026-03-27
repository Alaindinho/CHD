import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/SuspendAccount.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ApiResponseToast from "./ApiResponseToast";
import ButtonLoader from "./ButtonLoader";

export default function SuspendAccount({ AccountToSuspended, setrefreshAccountList, closeModalSuspended }) {
    const RefcloseModal = useRef(null);// initialise en sécurisant avec des valeurs par défaut
    const [Inputs, setInputs] = useState({
        Suspended: AccountToSuspended?.Suspended ? Number(AccountToSuspended.Suspended) : 0,
        SuspendedMessage: AccountToSuspended?.SuspendedMessage || ""
    });
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);


    useEffect(() => {
        if (AccountToSuspended) {
            setInputs({
                Suspended: Number(AccountToSuspended.Suspended), // assure un nombre 0/1
                SuspendedMessage: AccountToSuspended.SuspendedMessage || ""
            });
        }
    }, [AccountToSuspended]);


    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    // Gestion universelle : différencie checkbox et autres inputs
    const handleChange = (e) => {
        const { name, type, checked, value } = e.target;

        if (type === "checkbox") {
            // stocke 1 ou 0 (le backend semble s'attendre à 0/1)
            setInputs((prev) => ({ ...prev, [name]: checked ? 1 : 0 }));
        } else {
            setInputs((prev) => ({ ...prev, [name]: value }));
        }

        setIsInputFocus(true);
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        setloading(true);
        setTimeout(() => {
            {
                axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/SuspendedAccount/${AccountToSuspended.AccountID}`, Inputs, {
                    withCredentials: true
                }).then(
                    function (Response) {

                        if (Response.data.Status === 0) {

                            setMessage(Response.data.Message);
                            setMessageType("success");
                            setrefreshAccountList();
                            closeModalSuspended();
                        } else if (Response.data.Status === 1) {
                            setMessage(Response.data.Message);
                            setMessageType("error");

                        } else {
                            setMessage(Response.data.Message);
                            setMessageType("error");
                        }
                    }
                ).finally(() => {
                    setloading(false);
                })
            }

        }, 3000);

    }



    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalSuspended();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlaySuspended">

            <div className="modal-contentSuspended" ref={RefcloseModal}>
                <div onClick={closeModalSuspended} className="closeModalSuspended"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>

                <div className="form-Content-Suspended">
                    <form onSubmit={handleSubmit}>

                        <div className='formInputSuspended'>
                            <label htmlFor="Suspended">Suspended*</label>
                            <input
                                type="checkbox"
                                id="Suspended"
                                onChange={(e) => handleChange(e)}
                                placeholder="Nom de la catégorie"
                                onFocus={() => handleFocus(1)}
                                onBlur={() => setIsInputFocus(0)}
                                autocomplete="off"
                                name='Suspended'
                                checked={Inputs.Suspended === 1}
                            // required
                            />
                        </div>
                        {AccountToSuspended.Suspended === 0 &&
                            <div className='formInputSuspended'>
                                <fieldset id="textarea" style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
                                    <legend> <label htmlFor="SuspendedMessage">Suspended Message*</label></legend>
                                    <textarea
                                        id="SuspendedMessage"
                                        onChange={(e) => handleChange(e)}
                                        placeholder="Suspended Message"
                                        onFocus={() => handleFocus(2)}
                                        onBlur={() => setIsInputFocus(0)}
                                        autocomplete="off"
                                        name="SuspendedMessage"
                                        value={Inputs.SuspendedMessage}
                                    // required
                                    ></textarea>
                                </fieldset>

                            </div>
                        }
                        <div className='Btn_UpdateStatus'>

                            <button
                                disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_Suspended"
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? <span>{AccountToSuspended.Suspended === 0 ? 'Suspended' : 'Actived'}</span>  : <span>Chargement</span>}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>

                            {/* <button disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}>{!loading ? <span>{AccountToSuspended.Suspended === 0 ? 'Suspended' : 'Actived'}</span> : <span>Chargement</span>}{loading && <ButtonLoader />}</button> */}
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>

                    </form>
                </div>


            </div>
        </div>
    )
}