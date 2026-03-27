import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../src/Style/ChangePIN.css";
import { faEye, faEyeSlash, faInfoCircle, faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ButtonLoader from "../Component/BackOffice/ButtonLoader";
import ApiResponseToast from "../Component/BackOffice/ApiResponseToast";

export default function ChangePIN({ CustomerID, closeModalchangePin }) {
    const RefcloseModal = useRef(null);
    const [Inputs, setInputs] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [ShowPassword, setShowPassword] = useState(false);
    const [ShowConfirmPassword, setShowConfirmPassword] = useState(false);
    const [newPin, setNewPin] = useState();
    const [confirm_PIN, setConfirm_PIN] = useState();


    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        if (name === 'New_PIN') {
            setNewPin(value);
        }
        if (name === 'Confirm_PIN') {
            setConfirm_PIN(value);
        }

        setInputs(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);

    }

    const handleSubmit = (event) => {
        event.preventDefault();

        if (newPin !== confirm_PIN) {
            setMessage('le nouveau PIN est différent de la confirmation');
            setMessageType("error");

        } else {
            setloading(true);
            setTimeout(() => {
                {
                    axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/ChangePIN/${CustomerID}`, Inputs, {
                        withCredentials: true
                    }).then(
                        function (Response) {

                            if (Response.data.Status === 0) {

                                setMessage(Response.data.Message);
                                setMessageType("success");
                                setTimeout(() => {
                                    closeModalchangePin();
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
            closeModalchangePin();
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

    const handleKeyDown = (event) => {
        const validKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace'];
        if (!validKeys.includes(event.key)) {
            event.preventDefault();
        }

    }


    return (
        <div className="modal-overlayChangePINForm">

            <div className="modal-contentChangePINForm" ref={RefcloseModal}>
                <div onClick={closeModalchangePin} className="closeModalChangePIN"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="form-Content">
                    <form onSubmit={handleSubmit}>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Old_PIN">Ancien PIN*</label></legend>
                                <input
                                    type="text"
                                    id="Old_PIN"
                                    onChange={(e) => handleChange(e)}
                                    onKeyDown={(event) => handleKeyDown(event)}
                                    placeholder="Ancien PIN"
                                    onFocus={() => handleFocus(1)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='Old_PIN'
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="New_PIN">Nouveau PIN*</label></legend>
                                <input
                                    type={!ShowPassword ? "password" : "text"}
                                    id="New_PIN"
                                    onChange={(e) => handleChange(e)}
                                    onKeyDown={(event) => handleKeyDown(event)}
                                    placeholder="Nouveau PIN"
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='New_PIN'
                                    required
                                />
                                <span className='eyes' onClick={() => handleShowPassword(1)}>
                                    {ShowPassword ? <FontAwesomeIcon icon={faEye}></FontAwesomeIcon> : <FontAwesomeIcon icon={faEyeSlash}></FontAwesomeIcon>}
                                </span>
                            </fieldset>

                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 3 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Confirm_PIN">Confirmer le PIN*</label></legend>
                                <input
                                    type={!ShowConfirmPassword ? "password" : "text"}
                                    id="Confirm_PIN"
                                    onChange={(e) => handleChange(e)}
                                    onKeyDown={(event) => handleKeyDown(event)}
                                    placeholder="Confirmer le PIN"
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='Confirm_PIN'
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
                                        {!loading ? 'Changer le PIN' : 'Chargement'}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>


                            {/* <button disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}>{!loading ? <span>Changer le PIN</span> : <span>Chargement</span>}{loading && <ButtonLoader />}</button> */}
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>

                    </form>
                </div>


            </div>
        </div>
    )
}