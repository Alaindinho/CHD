import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../src/Style/ChangePIN.css";
import { faEye, faEyeSlash, faInfoCircle, faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ButtonLoader from "../Component/BackOffice/ButtonLoader";
import ApiResponseToast from "../Component/BackOffice/ApiResponseToast";

export default function ChangePassword({ CustomerID, closeModalchangePassword }) {
    const RefcloseModal = useRef(null);
    const [Inputs, setInputs] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [ShowPassword, setShowPassword] = useState(false);
    const [ShowConfirmPassword, setShowConfirmPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [ConfirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");


    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        if (name === "New_Password") {
            setPassword(value);
            validatePassword(value);
        }
        if (name === "Confirm_Password") {
            setConfirmPassword(value);
        }

        setInputs(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);

    }

    const handleSubmit = (event) => {
        event.preventDefault();

        if (password !== ConfirmPassword) {
            setMessage('le nouveau mot de passe est différent de la confirmation');
            setMessageType("error");

        } else {
            setloading(true);
            setTimeout(() => {
                {
                    axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/ChangePassword/${CustomerID}`, Inputs, {
                        withCredentials: true
                    }).then(
                        function (Response) {

                            if (Response.data.Status === 0) {

                                setMessage(Response.data.Message);
                                setMessageType("success");
                                setTimeout(() => {
                                    closeModalchangePassword();
                                }, 3000);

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



    }

    //--------------fermer le modal--------------------
    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalchangePassword();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);

    const handleShowPassword = (index) => {
        if (index === 1) {
            setShowPassword(!ShowPassword);
        } else {
            setShowConfirmPassword(!ShowConfirmPassword);
        }

    }

    // controle sur password
    const validatePassword = (pwd) => {
        if (!pwd) {
            setError(""); // Ne rien afficher si le champ est vide
            return;
        }

        if (!/[a-z]/.test(pwd)) {
            setError("• Doit contenir au moins une minuscule (a-z).");
            return;
        }
        if (!/[A-Z]/.test(pwd)) {
            setError("• Doit contenir au moins une majuscule (A-Z).");
            return;
        }
        if (!/[0-9]/.test(pwd)) {
            setError("• Doit contenir au moins un chiffre (0-9).");
            return;
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(pwd)) {
            setError("• Doit contenir au moins un caractère spécial (!@#$...).");
            return;
        }
        if (pwd.length < 8) {
            setError("• Doit contenir au moins 8 caractères.");
            return;
        }

        setError(""); // Aucune erreur si toutes les conditions sont respectées
    };


    return (
        <div className="modal-overlayChangePINForm">

            <div className="modal-contentChangePINForm" ref={RefcloseModal}>
                <div onClick={closeModalchangePassword} className="closeModalChangePIN"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="form-Content">
                    <form onSubmit={handleSubmit}>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Old_PIN">Ancien Mot de passe*</label></legend>
                                <input
                                    type="text"
                                    id="Old_PIN"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Ancien Password"
                                    onFocus={() => handleFocus(1)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='Old_Password'
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="New_PIN">Nouveau Mot de passe*</label></legend>
                                <input
                                    type={!ShowPassword ? "password" : "text"}
                                    id="New_PIN"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Nouveau Password"
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='New_Password'
                                    required
                                />
                                <span className='eyes' onClick={() => handleShowPassword(1)}>
                                    {ShowPassword ? <FontAwesomeIcon icon={faEye}></FontAwesomeIcon> : <FontAwesomeIcon icon={faEyeSlash}></FontAwesomeIcon>}
                                </span>
                            </fieldset>
                            <div className='passwordInfoContent'>
                                {error && <span className='passwordhelp'>
                                    {error}
                                </span>}
                            </div>
                        </div>


                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 3 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Confirm_PIN">Confirmer le Mot de passe*</label></legend>
                                <input
                                    type={!ShowConfirmPassword ? "password" : "text"}
                                    id="Confirm_PIN"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Confirmer le Password"
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='Confirm_Password'
                                    required
                                />

                                <span className='eyes' onClick={() => handleShowPassword(2)}>
                                    {ShowConfirmPassword ? <FontAwesomeIcon icon={faEye}></FontAwesomeIcon> : <FontAwesomeIcon icon={faEyeSlash}></FontAwesomeIcon>}
                                </span>
                            </fieldset>


                        </div>
                        <div className='Btn_ChangePIN_Content'>
                            <button
                                disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_ChangePIN"
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? 'Changer le Mot de passe' : 'Chargement'}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>

                           {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>

                    </form>
                </div>


            </div>
        </div>
    )
}