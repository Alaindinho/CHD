import '../../Style/BackOffice/Register.css';
import { useNavigate } from 'react-router-dom';
import logo from "../../Assetes/logo.png";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ButtonLoader from './ButtonLoader';
import ApiResponseToast from './ApiResponseToast';

export default function CompleteRegister({ UserName, Email, CustomerPhoneNumber, customerToUpdate, register, onRegisterSuccess }) {

    const [Inputs, setInputs] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const navigate = useNavigate();





    useEffect(() => {
        if (customerToUpdate) {
            setInputs({
                Username: customerToUpdate.UserName || "",
                CategorieDescription: customerToUpdate.Description || "",
                CartType: customerToUpdate.CartType || "",
            });
        }
    }, [customerToUpdate]);

    useEffect(() => {
        if (!customerToUpdate && UserName) {
            setInputs(prev => ({ ...prev, Username: UserName }));
        }
    }, [UserName, customerToUpdate]);




    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        setIsInputFocus(true);
        setInputs(Prev => ({ ...Prev, [name]: value }));

    }

    const handleSubmit = (event) => {
        event.preventDefault();
        // console.log('Inputs', Inputs);

        setloading(true);
        setTimeout(() => {
            axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/completeRegister/?Email=${Email}&PhoneNumber=${CustomerPhoneNumber}`, Inputs, {
                withCredentials: true
            }).then(
                function (Response) {

                    if (Response.data.Status === 0) {

                        console.log("Response.data", Response.data);
                        setMessage(Response.data.Message);
                        setMessageType("success");

                        localStorage.setItem("customer", JSON.stringify(Response.data.SESSION));

                        setTimeout(() => {
                            if (register) {
                                console.log("register1", register);
                                onRegisterSuccess();
                            }

                        }, 3000);

                    } else {
                        setMessage(Response.data.Message);
                        setMessageType("error");

                    }
                }
            ).finally(() => {
                setloading(false);
            });
        }, 3000);

    }




    return (
        <div className="CompleteRegister">
            <div className='register_content'>
                <div className='register_logo'>

                    <span>
                        <img src={logo} alt='logo' />
                        <h1>Completez vos informations</h1>
                    </span>
                </div>
                <div className='register_formContent'>
                    <form onSubmit={handleSubmit}>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="CustomerName">Nom*</label></legend>
                                <input
                                    type="text"
                                    id="CustomerName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Nom"
                                    onFocus={() => handleFocus(1)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='CustomerName'
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 2 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="firstName">Prénom*</label></legend>
                                <input
                                    type="text"
                                    id="firstName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Prénom"
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='firstName'
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 3 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="UserName">Nom d'utilisateur*</label></legend>
                                <input
                                    type="text"
                                    id="UserName"
                                    onChange={(e) => handleChange(e)}
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='Username'
                                    value={Inputs.Username}
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 4 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="Pays">Pays*</label></legend>
                                <input
                                    type="text"
                                    id="Pays"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Pays"
                                    onFocus={() => handleFocus(4)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='Country'
                                    autoCapitalize="none"
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 5 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="Ville">Ville*</label></legend>
                                <input
                                    type="text"
                                    id="Ville"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Ville"
                                    onFocus={() => handleFocus(5)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='City'
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 6 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="Adresse">Adresse*</label></legend>
                                <input
                                    type="text"
                                    id="Adresse"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Adresse"
                                    onFocus={() => handleFocus(6)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='Adresse'
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 7 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="CodePostal">Code Postal*</label></legend>
                                <input
                                    type="text"
                                    id="CodePostal"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Code Postal"
                                    onFocus={() => handleFocus(7)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='CodePostal'
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 8 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="CustomerName">Identité*</label></legend>
                                <span className='identification' onBlur={() => setIsInputFocus(0)}>
                                    <label className='selectID'>
                                        <select
                                            name='CartType'
                                            onFocus={() => handleFocus(8)}
                                            value={Inputs.CartType} // valeur contrôlée
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">--</option>
                                            <option>CNI</option>
                                            <option>Passport</option>
                                            <option>Permis</option>
                                        </select>
                                    </label>
                                    <label className='input-CartID-content'>
                                        <input
                                            type="text"
                                            id="CartID"
                                            onChange={(e) => handleChange(e)}
                                            placeholder="ID de la Carte"
                                            onFocus={() => handleFocus(8)}
                                            autocomplete="on"
                                            name='CartID'
                                            className='input-CartID'
                                            required
                                        />
                                    </label>
                                </span>


                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 9 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label>Genre*</label></legend>
                                <span className='genre'
                                    onClick={() => handleFocus(9)}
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
                                            onFocus={() => handleFocus(9)}
                                            // onBlur={() => setIsInputFocus(0)}
                                            required
                                            className='radio'
                                        />
                                        <label For="genre-M">Masculin</label>
                                    </label>
                                    <label className='radio-align'>
                                        <input
                                            type="radio"
                                            name="Genre"
                                            value="F"
                                            id="genre-F"
                                            onChange={(e) => handleChange(e)}
                                            onFocus={() => handleFocus(9)}
                                            // onBlur={() => setIsInputFocus(0)}
                                            required
                                            className='radio'
                                        />
                                        <label For="genre-F">Féminin</label>
                                    </label>
                                </span>


                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 10 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="Date">Date de naissance*</label></legend>
                                <input
                                    type="date"
                                    id="Date"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="JJ/MM/AAAA"
                                    onFocus={() => handleFocus(10)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='Date'
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='Btn_registerContent'>

                            <button
                                disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_login"
                                id="Btn_register"
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? 'Completer' : 'Chargement'}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>

                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>


                        {/* <div className='Btn_register'>
                            <button disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}>{!loading ? <span>Completer</span> : <span>Chargement</span>}{loading && <ButtonLoader />}</button>
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div> */}
                        <div className='ligneseparation'></div>
                        <div className='haveAccount'>
                            <p>Vos données restent confidentiel avec Cecile Horizon </p>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    )
}