import { Link, useNavigate } from 'react-router-dom';
import '../Style/Header.css';
import logo from '../Assetes/logo.png';
import React, { useEffect, useState } from 'react';
import useLogout from './BackOffice/Logout';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown, faGear, faUser } from '@fortawesome/free-solid-svg-icons';
import { useRef } from 'react';
import ChangePIN from './ChangePIN';
import ChangePassword from './ChangePassword';
import axios from 'axios';
import { decryptData } from './Decryptdata';

export default function StepProgressHeader({ setProductItems, IsSessionActive, SessionCustomerID, IsProfilProviderRef }) {
    const navigate = useNavigate();
    const [showprofilmenu, setshowprofilmenu] = useState(false);
    const [ShowChangePIN, setShowChangePin] = useState(false);
    const [ShowChangePassword, setShowChangePassword] = useState(false);
    const profilMenuRef = useRef(null);
    const listRef = useRef(null);
    const { handleLogout } = useLogout();
    const [customers, setCustomers] = useState([]);

    


    const handleLogoHomeClick = () => {

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Home");
    };

    const handleRegisterClick = () => {

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Register");
    };

    const handleLoginClick = () => {

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Login");
    };

    const handleprofil = () => {
        setshowprofilmenu(!showprofilmenu);
    }

    const handleMenuListClickOutside = (event) => {

        if (listRef.current && !listRef.current.contains(event.target) && !event.target.closest(".menus")) {
            setshowprofilmenu(false);
        }
    }


    React.useEffect(() => {
        document.addEventListener('mousedown', handleMenuListClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleMenuListClickOutside);
        };
    }, []);

    const handleChangePin = () => {
        setShowChangePin(true);

    }
    const handleChangePassword = () => {
        setShowChangePassword(true);

    }

    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (ShowChangePIN) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [ShowChangePIN]);


    //-------Customer Datas--------------------------

    const GetCustomerInfos = (value) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getCustomerData/${value}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setCustomers(token);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    setCustomers([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        if (SessionCustomerID) {
            GetCustomerInfos(SessionCustomerID);
        }

    }, [SessionCustomerID]);




    return (
        <header className="header1" >  {/*  ref={header1Ref} style={header1Style} */}

            <div className="ContentMenuBarLogo">
                <div className="logo" onClick={handleLogoHomeClick}>
                    <img src={logo} alt="" />
                    <div class="logo-container">
                        <h1 id="page-logo">Cecile HORIRON</h1>
                    </div>
                </div>
            </div>

            <div className="myicons">

                <div className={IsSessionActive ? "profil-icon" : "profil-icon2"} onClick={handleprofil} ref={profilMenuRef}>
                    {IsProfilProviderRef === true ? <FontAwesomeIcon icon={faGear} className="header-icon"></FontAwesomeIcon> :
                        <FontAwesomeIcon icon={faUser} className="header-icon"></FontAwesomeIcon>}

                    <FontAwesomeIcon icon={faAngleDown} className="header-icon"></FontAwesomeIcon>

                    {showprofilmenu &&
                        <ul className="list" style={{ top: profilMenuRef.current.offsetHeight + 4 }} ref={listRef}>

                            {/* {IsBackOfficeUser && <Link to="/BackOfficeHome"><li>Paramètre Général</li></Link>} */}

                            {!IsSessionActive ?
                                <span className="hideLoginbloc">
                                    <li onClick={handleRegisterClick}>S'inscrire</li>
                                    <li onClick={handleLoginClick}>Connexion</li>
                                </span>
                                :
                                <span>
                                    {IsProfilProviderRef === true ?
                                        <span>

                                           {customers.Level >= 2 &&  <li onClick={handleChangePin}>Changer le PIN</li>}
                                            <li onClick={handleChangePassword}>Changer le mot de passe</li>
                                        </span>
                                        : <span>
                                            <li>Compte</li>
                                            <li>Profil</li>
                                            <li>Mes transactions</li>
                                        </span>}
                                    <li className="deconnexion" onClick={() => handleLogout()}>Deconnexion</li>
                                </span>
                            }
                        </ul>
                    }

                </div>
                {ShowChangePIN && <ChangePIN CustomerID={SessionCustomerID} closeModalchangePin={() => setShowChangePin(false)} />}
                {ShowChangePassword && <ChangePassword CustomerID={SessionCustomerID} closeModalchangePassword={() => setShowChangePassword(false)} />}

                {!IsSessionActive ?

                    <div className="Btn_boutonsignUp-signIn">
                        <Link to="/Register"><button className="signUp">S'inscrire</button></Link>
                        <Link to="/Login"> <button className="signIn">se connecter</button></Link>
                    </div> :
                    <div className="Btn_boutonsignUp-signIn">
                        <button className="btn_Deconnexion" onClick={() => handleLogout()}>Deconnexion</button>
                    </div>
                }


            </div>

        </header>
    )
}