import '../../Style/BackOffice/Login.css';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../../Assetes/logo.png";
import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faInfo, faInfoCircle } from '@fortawesome/free-solid-svg-icons';
import CountryCode from './CountyCode';
import axios from 'axios';
import ButtonLoader from './ButtonLoader';
import ApiResponseToast from './ApiResponseToast';
import ForgotPasswordOverlay from '../ForgotPasswordOverlay';

export default function Login({ setProductItems, setRegister }) {

    const [Inputs, setInputs] = useState({ "loginMethod": "phone" });
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [ShowPassword, setShowPassword] = useState(false);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [loginMethod, setLoginMethod] = useState("phone");
    const [isForgotPasswordOpen, setForgotPasswordOpen] = useState(false);




    const navigate = useNavigate();


    const handleKeyDown = (event) => {
        const validKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'Backspace'];
        if (!validKeys.includes(event.key)) {
            event.preventDefault();
        }

    }

    const handleShowPassword = () => {

        setShowPassword(!ShowPassword);

    }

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

        setloading(true);
        setTimeout(() => {
            axios.post('http://localhost:80/CecilehorizonDigitAPI/config/login', Inputs, {
                withCredentials: true
            }).then(
                function (Response) {

                    if (Response.data.Status === 0) {
                        setMessage(Response.data.Message);
                        setMessageType("success");
                        // Enregistrer les infos de l'utilisateur dans localStorage
                        localStorage.setItem("customer", JSON.stringify(Response.data.SESSION));
                        //console.log("Session trouvée :", JSON.stringify(Response.data.SESSION));
                        const timer = setTimeout(() => {
                            navigate("/ProfilUserInfo");
                            // navigate("/ProfilAccountInfo");
                        }, 3000);
                        return () => clearTimeout(timer);


                    } else if (Response.data.Status === 1) {
                        setMessage(Response.data.Message);
                        setMessageType("error");

                    } else if (Response.data.Status === 2) {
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

    const handleLogoHomeClick = () => {

        console.log('typeof(setProductItems)', typeof (setProductItems));

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Home");
    };
    // const handleForgotPasswordOverlay = () => {
    //     navigate("/ForgotPasswordOverlay");
    // };
    const handleForgotPasswordOverlay = () => {
        setForgotPasswordOpen(true);
    };

    const handleWhatsApp = async (phoneNumber) => {
        try {
            const response = await fetch('/api/send-reset-whatsapp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: phoneNumber }),
            });

            if (!response.ok) throw new Error('Échec de l’envoi');
            console.log('Message WhatsApp envoyé');
        } catch (err) {
            console.error('Erreur WhatsApp:', err);
        }
    };
    const handleEmail = async (email) => {
        try {
            const response = await fetch('/api/send-reset-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            if (!response.ok) throw new Error('Échec de l’envoi');
            console.log('Email envoyé avec succès');
        } catch (err) {
            console.error('Erreur lors de l’envoi de l’email:', err);
        }
    };

    const handleGoToRegister = () => {

        if (typeof (setRegister) === 'function') {
            setRegister(false);
        }
        navigate("/Register");
    };


    return (
        <div className="login">
            <div className='login_content'>
                <div className='login_logo'>
                    {/* <Link to="/Home"> */}
                    <img src={logo} alt='logo' onClick={handleLogoHomeClick} />
                    {/* </Link> */}
                    <h1>Se Connecter</h1>
                </div>
                <div className='login_formContent'>
                    <form onSubmit={handleSubmit}>

                        <div className="formInput loginMethod">
                            <label>
                                <input
                                    type="radio"
                                    name="loginMethod"
                                    value="phone"
                                    checked={loginMethod === "phone"}
                                    onChange={(e) => { setLoginMethod(e.target.value); setInputs([]); setInputs(Prev => ({ ...Prev, [e.target.name]: e.target.value })); }}
                                />
                                Téléphone
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="loginMethod"
                                    value="email"
                                    checked={loginMethod === "email"}
                                    onChange={(e) => { setLoginMethod(e.target.value); setInputs([]); setInputs(Prev => ({ ...Prev, [e.target.name]: e.target.value })); }}
                                />
                                Email
                            </label>
                        </div>



                        {loginMethod === "phone" ? (
                            <div className='formInput'>
                                <fieldset style={{ border: IsInputFocus === 2 ? '2px solid #1CF0D7' : '' }}>
                                    <legend> <label htmlFor="CustomerPhoneNumber">Téléphone*</label></legend>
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
                                        autoComplete="off"
                                        name='CustomerPhoneNumber'
                                        required={loginMethod === "phone"}
                                    />
                                </fieldset>
                            </div>
                        ) : (
                            <div className='formInput'>
                                <fieldset style={{ border: IsInputFocus === 1 ? '2px solid #1CF0D7' : '' }}>
                                    <legend><label htmlFor="CustomerEmail">Email*</label></legend>
                                    <input
                                        type="email"
                                        id="CustomerEmail"
                                        onChange={(e) => handleChange(e)}
                                        placeholder="Email"
                                        onFocus={() => handleFocus(1)}
                                        onBlur={() => setIsInputFocus(0)}
                                        autoComplete="off"
                                        name='CustomerEmail'
                                        required={loginMethod === "email"}
                                    />
                                </fieldset>
                            </div>
                        )}

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 4 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="CustomerPassword">Mot de passe*</label></legend>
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
                                    value={Inputs.password || ""}
                                    required
                                />
                                <span className='eyes' onClick={() => handleShowPassword(1)}>
                                    {ShowPassword ? <FontAwesomeIcon icon={faEye} className='InfoIcon'></FontAwesomeIcon> : <FontAwesomeIcon icon={faEyeSlash} className='InfoIcon'></FontAwesomeIcon>}
                                </span>
                            </fieldset>

                        </div>
                        <div className='formInput'>
                            <span className='forgetPasswordContent'>
                                <span className='forgetPassword' onClick={handleForgotPasswordOverlay}>
                                    <FontAwesomeIcon icon={faInfoCircle}></FontAwesomeIcon>
                                    <span>Mot de passe oublié ? </span>
                                </span>
                            </span>
                            <ForgotPasswordOverlay
                                open={isForgotPasswordOpen}
                                onClose={() => setForgotPasswordOpen(false)}
                                onSendEmail={handleEmail}
                                onSendWhatsApp={handleWhatsApp}
                            />

                        </div>
                        <div className='formInput'>
                            <span className='termscontent'>
                                <span className='terms'>
                                    <input type="checkbox" id="savepassword" name='savepassword' onChange={(e) => handleChange(e)} required />
                                    <label for="savepassword">
                                        Se souvenir de moi.
                                    </label>
                                </span>
                            </span>
                        </div>
                        <div className='Btn_loginContent'>

                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                            <button
                                disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_login"
                                id="btn_login"
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? 'Se Connecter' : 'Chargement'}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>
                        </div>
                        <div className='ligneseparation'></div>
                        <div className='haveAccount'>
                            <p>Vous n'avez pas encore de compte ? <strong onClick={handleGoToRegister}> Inscrivez-vous </strong>.</p>
                            {/* <p>Vous n'avez pas encore de compte ? <a href="/Register"> Inscrivez-vous </a>.</p> */}
                        </div>
                    </form>
                </div>
            </div>

        </div>
    )
}