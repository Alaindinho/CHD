import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/BackOfficeHome.css";
import { faBars, faPowerOff, faTimes } from "@fortawesome/free-solid-svg-icons";
import * as Icons from "@fortawesome/free-solid-svg-icons";
import logo from "../../Assetes/logo.png";
import { Link } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import profillogo from "../../Assetes/men.png";
import { faBell } from "@fortawesome/free-regular-svg-icons";
import ProfilManager from "./ProfilManager";
import axios from "axios";
import { decryptData } from "../Decryptdata";
import useLogout from "./Logout";
import ProductManager from "./ProductManager";
import OrderManager from "./OrderManager";
import ProcessLogsManager from "./ProcessLogsManager";
import Dashboard from "../Dashboard/Dashboard";
import CustomerAccountManager from "./CustomerAccountManager";
import NotificationGatewayManager from "./NotificationGatewayManager";

export default function BackOfficeHome() {
    const [focus, setfocus] = useState("Tableau de bord");
    const [CustomerPermissions, setCustomerPermissions] = useState([]);
    const [RefreshMenu, setRefreshMenu] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [ordercount, setOrdercount] = useState(0);
    const [activeComponent, setActiveComponent] = useState(<Dashboard />);
    const RefBackOfficeMenu = useRef(null);
    const { handleLogout } = useLogout();


    const customerSession = localStorage.getItem('customer');

    const componentMapping = {
        "Gestion des Profils": <ProfilManager setRefreshMenu={setRefreshMenu} />,
        "Gestion des produits": <ProductManager />,
        "Gestion des commandes": <OrderManager />,
        "Logs": <ProcessLogsManager />,
        "Tableau de bord": <Dashboard />,
        "Gestion des clients": <CustomerAccountManager />,
        "Notifications GateWays": <NotificationGatewayManager />,
        // Ajoute d'autres permissions ici si besoin
    };



    const handlePermissionClick = (PermissionName) => {
        setActiveComponent(componentMapping[PermissionName]);
        setIsMenuOpen(false);
        setfocus(focus === PermissionName ? null : PermissionName);
    };



    const getPermissions = (value) => {
        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getCustomerPermissions/${value}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0 && Response.data.Token) {

                    const encryptedDatas = Response.data.Token;
                    const decryptedData = decryptData(encryptedDatas);

                    try {
                        // Parser la chaîne JSON en un objet
                        const parsedData = JSON.parse(decryptedData);

                        if (parsedData && typeof parsedData === 'object') {
                            // Convertir l'objet en tableau (valeurs uniquement)
                            const decryptedArray = Object.values(parsedData);

                            setCustomerPermissions(decryptedArray); // Mettre à jour l'état avec le tableau
                        } else {
                            console.log('Problème lors du parsing ou du décryptage');
                        }
                    } catch (error) {
                        console.log('Erreur de parsing JSON:', error);
                    }


                } else if (Response.data.Status === 1) {
                    console.log("Erreur dans la réponse :", Response.data);
                }

            }).catch(function (error) {
                console.log("Erreur lors de l'appel à l'API :", error);
            });
    }

    React.useEffect(() => {
        if (customerSession) {
            const customerSession1 = JSON.parse(customerSession);
            const SessionCustomerID = customerSession1.CustomerID;

            getPermissions(SessionCustomerID);
        }

    }, [RefreshMenu]);//RefreshMenu

    const handleClickOutside = (event) => {//verifier si le clic ne s'est pas fait sur le menu && !menuRef.current.contains(event.target)  
        if (RefBackOfficeMenu.current && !RefBackOfficeMenu.current.contains(event.target) && !event.target.closest(".iconMenuBackoffice")) {

            setIsMenuOpen(false);
        }
    };
    React.useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    //---compter le nombre de commande non traité------------------------------------------------

    const GetOrdercount = (category) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getOrderData/${category}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setOrdercount(token);
                            console.log(token.length);
                            
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setOrdercount(0);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        GetOrdercount("2");
    }, []);


    return (
        <div className="backOffice">
            <div className={`backOfficeMenu ${isMenuOpen ? "backOfficeMenu" : "backOfficeMenuclose"}`} ref={RefBackOfficeMenu} >
                <div className="Menulogo">
                    <Link to="/Home">
                        <img src={logo} alt="" />
                    </Link>
                </div>
                <div className="Menulist">
                    {CustomerPermissions.length > 0 ?
                        <ul>
                            {CustomerPermissions.map((CustomerPermission, index) => {

                                const iconName = CustomerPermission.IconName; // Ex: "faHandshake"
                                const icon = Icons[iconName]; // Récupère l'icône correspondante

                                return (
                                    <li className={focus === CustomerPermission.PermissionName ? "menufocus" : "menu"} key={index} onClick={() => handlePermissionClick(CustomerPermission.PermissionName)}>
                                        <span className="Menulisticon">
                                            {icon ? (
                                                <FontAwesomeIcon icon={icon} />
                                            ) : (
                                                <FontAwesomeIcon icon={Icons.faQuestionCircle} /> // Icône par défaut si non trouvée
                                            )}
                                        </span>
                                        {CustomerPermission.PermissionName}
                                    </li>
                                );
                            }
                            )}

                        </ul> : <ul><li>pas de permission</li></ul>}
                </div>
                <div className="menudeconnexion" onClick={() => handleLogout()}>
                    <span className="iconOut"><FontAwesomeIcon icon={faPowerOff}></FontAwesomeIcon></span>Deconnexion
                </div>
            </div>
            <div className="MenuContent">
                <div className="MenuContentTitle">
                    <div className="notification">
                        <span className="iconMenuBackoffice" >{!isMenuOpen ? <FontAwesomeIcon icon={faBars} onClick={() => setIsMenuOpen(true)} /> : (<FontAwesomeIcon icon={faTimes} onClick={(event) => { event.stopPropagation(); setIsMenuOpen(false); }} />)}</span>
                        <div className="MenulogoPhone">
                            <Link to="/Home">
                                <img src={logo} alt="" />
                            </Link>
                        </div>
                        <div className="notificationcomp" onClick={() => handlePermissionClick("Gestion des commandes")}>
                            <FontAwesomeIcon icon={faBell}></FontAwesomeIcon>
                            <span className="Order-count">{ordercount.length}</span>
                        </div>
                    </div>
                    <div className="profilIcon">
                        {/* <span className="notificationPhone"><FontAwesomeIcon icon={faBell}></FontAwesomeIcon></span> */}
                        <span className="notificationPhone" onClick={() => handlePermissionClick("Gestion des commandes")}>
                            <FontAwesomeIcon icon={faBell}></FontAwesomeIcon>
                            <span className="Order-count">{ordercount.length}</span>
                        </span>
                        <span className="userName">User Name</span>
                        <div className="profil-logo">
                            <img src={profillogo} alt=""></img>
                        </div>
                    </div>
                </div>
                <div className="MenuContentBody">
                    {activeComponent ? activeComponent
                        : <p>Veuillez sélectionner une permission</p>}

                </div>

            </div>

        </div>
    )
}