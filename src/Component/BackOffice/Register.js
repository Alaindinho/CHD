import '../../Style/BackOffice/Register.css';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../../Assetes/logo.png";
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faInfo, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import CountryCode from './CountyCode';
import axios from 'axios';
import ButtonLoader from './ButtonLoader';
import ApiResponseToast from './ApiResponseToast';

export default function Register({ setProductItems, onRegisterSuccess, register }) {

    const [Inputs, setInputs] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [ShowPassword, setShowPassword] = useState(false);
    const [ShowConfirmPassword, setShowConfirmPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [ConfirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [confirmpassworderror, setconfirmpassworderror] = useState("");
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const navigate = useNavigate();


    const handleKeyDown = (event) => {
        const validKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace'];
        if (!validKeys.includes(event.key)) {
            event.preventDefault();
        }

    }

    const handleShowPassword = (index) => {
        if (index === 1) {
            setShowPassword(!ShowPassword);
        } else {
            setShowConfirmPassword(!ShowConfirmPassword);
        }

    }
    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        setIsInputFocus(true);

        if (name === "password") {
            setPassword(value);
            validatePassword(value);
        }
        if (name === "confirmpassword") {
            setConfirmPassword(value);
        }
        // if (name === "email") {
        //     if (value.length === 1) {
        //         value = value.toLowerCase(); // Force la première lettre en minuscule
        //     }
        // }


        setInputs(Prev => ({ ...Prev, [name]: value }));

    }

    const handleSubmit = (event) => {
        event.preventDefault();
        if (password !== ConfirmPassword) {
            setconfirmpassworderror("Les mot de passe ne correspondent pas");
        } else {
            setconfirmpassworderror("");

            setloading(true);
            setTimeout(() => {
                axios.post('http://localhost:80/CecilehorizonDigitAPI/config/register', Inputs, {
                    withCredentials: true
                }).then(
                    function (Response) {
                        console.log('Response.data', Response.data);

                        if (Response.data.Status === 2) {
                            setMessage(Response.data.Message);
                            setMessageType("success");
                            localStorage.setItem("customer", JSON.stringify(Response.data.SESSION));

                            setTimeout(() => {
                                if (register) {
                                    console.log("register1", register);
                                    onRegisterSuccess();
                                } else {
                                    console.log("register2", register);
                                    navigate("/Login");
                                }
                              
                            }, 3000); // Rediriger après 3 secondes
                       

                        } else if (Response.data.Status === 0) {
                            setMessage(Response.data.Message);
                            setMessageType("error");

                        } else if (Response.data.Status === 1) {
                            setMessage(Response.data.Message);
                            setMessageType("error");

                        } else if (Response.data.Status === 3) {
                            setMessage(Response.data.Message);
                            setMessageType("error");
                        }
                    }
                ).finally(() => {
                    setloading(false);
                });
            }, 3000);
        }

    }

    // controle sur password
    const validatePassword = (pwd) => {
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

    const handleLogoHomeClick = () => {

        console.log('typeof(setProductItems)', typeof (setProductItems));

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Home");
    };

   const handleGoToLogin = () => {
        navigate("/Login");
    };



    return (
        <div className="register">
            <div className='register_content'>
                <div className='register_logo'>
                    {!register ?
                        <span >
                            <img src={logo} alt='logo' onClick={handleLogoHomeClick} />

                            <h1>S'inscrire</h1>
                        </span>
                        :
                        <span>
                            <img src={logo} alt='logo' />
                            <h1>Creation de compte</h1>
                        </span>}
                </div>
                <div className='register_formContent'>
                    <form onSubmit={handleSubmit}>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="CustomerName">Nom d'utilisateur*</label></legend>
                                <input
                                    type="text"
                                    id="CustomerName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Nom et Prénom"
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
                                <legend> <label For="CustomerPhoneNumber">Téléphone*</label></legend>
                                <span className='countryCode'>
                                    <CountryCode />
                                </span>
                                <input
                                    type="tel"
                                    id="CustomerPhoneNumber"
                                    onChange={(e) => handleChange(e)}
                                    onKeyDown={(event) => handleKeyDown(event)}
                                    placeholder="Téléphone"
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='CustomerPhoneNumber'
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 3 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="CustomerEmail">Email*</label></legend>
                                <input
                                    type="email"
                                    id="CustomerEmail"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Email (@gmail.com)"
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="on"
                                    name='CustomerEmail'
                                    autoCapitalize="none"
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 4 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="CustomerPassword">Mot de passe*</label></legend>
                                <input
                                    type={!ShowPassword ? "password" : "text"}
                                    id="CustomerPassword"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Mot de passe"
                                    onFocus={() => handleFocus(4)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='password'
                                    autoCapitalize="none"
                                    required
                                />
                                <span className='eyes' onClick={() => handleShowPassword(1)}>
                                    {ShowPassword ? <FontAwesomeIcon icon={faEye} className='InfoIcon'></FontAwesomeIcon> : <FontAwesomeIcon icon={faEyeSlash} className='InfoIcon'></FontAwesomeIcon>}
                                </span>
                            </fieldset>
                            <div className='passwordInfoCenter'>
                                <div className='passwordInfoContent'>
                                    {error && <span className='passwordhelp'>
                                        {/* le mot de passe doit comporter au moins une majuscule le mot de passe doit comporter au moins une majuscule */}
                                        {error}
                                    </span>}
                                    <span className='passwordInfo'>
                                        <FontAwesomeIcon icon={faInfoCircle} className='InfoIcon'></FontAwesomeIcon>
                                        <span>Le mot de passe doit contenir au moins 6 caractères </span>
                                    </span>
                                </div>
                            </div>


                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 5 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label For="CustomerConfirmPassword">Confirmer le mot de passe*</label></legend>
                                <input
                                    type={!ShowConfirmPassword ? "password" : "text"}
                                    id="CustomerConfirmPassword"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Confirmer le mot de passe"
                                    onFocus={() => handleFocus(5)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='confirmpassword'
                                    autoCapitalize="none"
                                    required
                                />
                                <span className='eyes' onClick={() => handleShowPassword(2)}>
                                    {ShowConfirmPassword ? <FontAwesomeIcon icon={faEye} className='InfoIcon'></FontAwesomeIcon> : <FontAwesomeIcon icon={faEyeSlash} className='InfoIcon'></FontAwesomeIcon>}
                                </span>
                            </fieldset>
                            <div className='passwordInfoCenter'>
                                <div className='passwordInfoContent'>
                                    {confirmpassworderror && <span className='passwordhelp'>
                                        {confirmpassworderror}
                                    </span>}
                                </div>
                            </div>
                        </div>
                        <div className='formInput'>
                            <span className='termscontent'>
                                <span className='terms'>
                                    <input type="checkbox" id="terms" name='agree' onChange={(e) => handleChange(e)} required />
                                    <label for="terms">
                                        En cochant ce cas, vous acceptez nos <a href="#">Conditions d'utilisation</a> et notre <a href="#">Politique de confidentialité</a> . Vous comprenez que vos données seront traitées conformément aux lois en vigueur.
                                    </label>
                                </span>
                            </span>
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
                                        {!loading ? 'S\'inscrire' : 'Chargement'}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>

                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>
                        <div className='ligneseparation'></div>
                        <div className='haveAccount'>
                            <p>Vous avez déjà un compte ? <strong onClick={handleGoToLogin}> Connectez-vous </strong> pour votre espace.</p>
                        </div>
                    </form>
                </div>
            </div>


        </div>
    )
}