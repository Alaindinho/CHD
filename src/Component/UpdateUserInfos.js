import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../src/Style/ChangePIN.css";
import { faEye, faEyeSlash, faInfoCircle, faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ButtonLoader from "../Component/BackOffice/ButtonLoader";
import ApiResponseToast from "../Component/BackOffice/ApiResponseToast";
import { decryptData } from "./Decryptdata";
import InputMask from 'react-input-mask';

export default function UpdateUserInfos({ CustomerID, closeModalUpdateUserInfos, setrefresh }) {
    const RefcloseModal = useRef(null);
    const [Inputs, setInputs] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [UserInfos, setUserInfos] = useState([]);


    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        setInputs(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);

    }

    useEffect(() => {
        if (UserInfos) {
            setInputs({
                UserName: UserInfos.UserName || "",
                CustomerName: UserInfos.CustomerName || "",
                Country: UserInfos.Country || "",
                City: UserInfos.City || "",
                Adresse: UserInfos.Adresse || "",
                CodePostal: UserInfos.CodePostal || "",
                Genre: UserInfos.Genre || "",
            });
        }
    }, [UserInfos]);

    //------------Get User infos

    const GetUserInfos = () => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getCustomerData/${CustomerID}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setUserInfos(token);
                            setrefresh(prev => !prev);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                }
            }).finally(() => {
                setloading(false);
            });
    }

    useEffect(() => {
        GetUserInfos();

    }, []);


    const handleSubmit = (event) => {
        event.preventDefault();

        setloading(true);

        axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/UpdateUserInfos/${CustomerID}`, Inputs, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {

                    setMessage(Response.data.Message);
                    setMessageType("success");
                    setTimeout(() => {
                        closeModalUpdateUserInfos();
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


    //--------------fermer le modal--------------------
    const handlehtmlFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalUpdateUserInfos();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handlehtmlFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handlehtmlFormclickOutside);
        };
    }, []);



    return (
        <div className="modal-overlayChangePINForm">

            <div className="modal-contentUpdateInfos" ref={RefcloseModal}>
                <div onClick={closeModalUpdateUserInfos} className="closeModalChangePIN"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="form-Content">
                    <form onSubmit={handleSubmit}>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="UserName">Nom d'utilisateur*</label></legend>
                                <input
                                    type="text"
                                    id="UserName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="User Name"
                                    onFocus={() => handleFocus(1)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='UserName'
                                    value={Inputs.UserName || ""}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="CustomerName">Nom*</label></legend>
                                <input
                                    type="text"
                                    id="CustomerName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Nom et Prénom"
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='CustomerName'
                                    value={Inputs.CustomerName || ""}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 3 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="CustomerName">Pays*</label></legend>
                                <input
                                    type="text"
                                    id="Pays"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Pays"
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='Country'
                                    value={Inputs.Country || ""}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 4 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Ville">Ville*</label></legend>
                                <input
                                    type="text"
                                    id="Ville"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Ville"
                                    onFocus={() => handleFocus(4)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='City'
                                    value={Inputs.City || ""}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 5 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Adresse">Adresse*</label></legend>
                                <input
                                    type="text"
                                    id="Adresse"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Adresse"
                                    onFocus={() => handleFocus(5)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='Adresse'
                                    value={Inputs.Adresse || ""}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 6 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="CodePostal">Code Postal*</label></legend>
                                <input
                                    type="text"
                                    id="CodePostal"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Code Postal"
                                    onFocus={() => handleFocus(6)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='CodePostal'
                                    value={Inputs.CodePostal || ""}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 7 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label>Genre</label></legend>
                                <span className='genre'
                                    onClick={() => handleFocus(7)}
                                    onBlur={() => setIsInputFocus(0)}
                                    tabIndex={-1}
                                >
                                    <label className='radio-align'>
                                        <input
                                            type="radio"
                                            name="Genre"
                                            value="M"
                                            id="genre-M"
                                            onChange={(e) => handleChange(e)}
                                            onFocus={() => handleFocus(7)}
                                            // onBlur={() => setIsInputFocus(0)}
                                            required
                                            checked={Inputs.Genre === "M"}
                                            className='radio'
                                        />
                                        <label htmlFor="genre-M">Masculin</label>
                                    </label>
                                    <label className='radio-align'>
                                        <input
                                            type="radio"
                                            name="Genre"
                                            value="F"
                                            id="genre-F"
                                            onChange={(e) => handleChange(e)}
                                            onFocus={() => handleFocus(7)}
                                            // onBlur={() => setIsInputFocus(0)}
                                            required
                                            checked={Inputs.Genre === "F"}
                                            className='radio'
                                        />
                                        <label htmlFor="genre-F">Féminin</label>
                                    </label>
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
                                        {!loading ? 'Mettre à jour' : 'Chargement'}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>

                        {/* <div className='Btn_ChangePIN'>
                            <button disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}>{!loading ? <span>Mettre à jour</span> : <span>Chargement</span>}{loading && <ButtonLoader />}</button>
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div> */}

                    </form>
                </div>


            </div>
        </div>
    )
}