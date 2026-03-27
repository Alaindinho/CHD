import React, { useEffect, useRef, useState } from "react";
import "../../Style/BackOffice/ProfilManager.css"
import axios from "axios";
import { decryptData } from "../Decryptdata";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisVertical, faPencil, faThumbtack, faTrash, faUser, faUserTie } from "@fortawesome/free-solid-svg-icons";
import ProfilForm from "./ProfilForm";
import ProfilConfirmdeleted from "./ProfilConfirmdeleted";
import UserOfProfile from "./UserOfProfile";
import { CirclePlus } from "lucide-react";


export default function ProfilManager({ setRefreshMenu }) {
    const [Profils, setProfil] = useState([]);
    const [ProfilToUpdate, setProfilToUpdate] = useState(null);
    const [ProfilToDelete, setProfilToDelete] = useState(null);
    const [refreshProfils, setrefreshProfils] = useState(false);
    const [ShowProfilForm, setShowProfilForm] = useState(false);
    const [ShowProfilDeleteconfirm, setShowProfilDeleteconfirm] = useState(false);
    const [SeclecedProfilID, setSeclecedProfilID] = useState(null);
    const [ProfilLink, setProfilLink] = useState(null);
    const [ShowUserOfProfil, setShowUserOfProfil] = useState(false);
    const [UsersCount, setUsersCount] = useState(0);
    // const menuIconRef = useRef(null);
    const profilMenuRef = useRef(null);




    // Rechercher les utilisateurs d'un profil
    const GetUsers = (ProfilID) => {
        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getUserOfProfil/${ProfilID}`, {
            withCredentials: true
        }).then(
            function (response) {
                if (response.data.Status === 0) {
                    const encryptedDatas = response.data.Token;
                    const decryptedData = decryptData(encryptedDatas);

                    try {
                        // Parser la chaîne JSON en un objet
                        const parsedData = JSON.parse(decryptedData);

                        if (parsedData && typeof parsedData === 'object') {
                            // Convertir l'objet en tableau (valeurs uniquement)
                            const decryptedArray = Object.values(parsedData);
                            setUsersCount(decryptedArray.length); // Mettre à jour l'état avec le tableau

                        } else {
                            console.log('Problème lors du parsing ou du décryptage');
                        }
                    } catch (error) {
                        console.log('Erreur de parsing JSON:', error);
                    }

                } else if (response.data.Status === 1) {
                    setUsersCount(0);
                    console.log('Erreur:', response.data.Message);

                } else if (response.data.Status === 2) {
                    console.log('Erreur:', response.data.Message);

                }
            }
        )
    }


    const GetProfil = () => {
        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/ListUserProfil', {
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

                            setProfil(decryptedArray); // Mettre à jour l'état avec le tableau
                        } else {
                            console.log('Problème lors du parsing ou du décryptage');
                        }
                    } catch (error) {
                        console.log('Erreur de parsing JSON:', error);
                    }


                } else if (Response.data.Status === 1) {
                    console.log("Erreur dans la réponse :", Response.data);
                }

            }
        ).catch(function (error) {
            console.log("Erreur lors de l'appel à l'API :", error);
        });
    }

    useEffect(() => {
        console.log('setRefreshMenu', setRefreshMenu);

        GetProfil();

    }, [refreshProfils]);

    const ProfilFormModal = () => {
        setShowProfilForm(true);
        setProfilToUpdate('');
    }

    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (ShowProfilForm || ShowProfilDeleteconfirm || ShowUserOfProfil) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [ShowProfilForm, ShowProfilDeleteconfirm, ShowUserOfProfil]);

    const OpenProfilmenu = (profilID) => {
        GetUsers(profilID);
        setSeclecedProfilID(SeclecedProfilID === profilID ? null : profilID);
    }

    const UpdateProfil = (profil) => {

        setShowProfilForm(true);
        setProfilToUpdate(profil);
        // setRefreshMenu(prev=>!prev);

    }
    const DeleteProfil = (ProfilID) => {
        setShowProfilDeleteconfirm(true);
        setProfilToDelete(ProfilID);
        // setRefreshMenu(prev=>!prev);

    }
    const AddUserToProfil = (profil) => {
        setShowUserOfProfil(true);
        setProfilLink(profil);
        // setRefreshMenu(prev=>!prev);

    }


    const handleClickOutside = (event) => {//verifier si le clic ne s'est pas fait sur le menu && !menuRef.current.contains(event.target)  
        if (profilMenuRef.current && !profilMenuRef.current.contains(event.target)  && !event.target.closest(".faEllipsisVerticalContent") && !event.target.closest(".Profilmenulist")) {
            setSeclecedProfilID(null);
        }
    };

    React.useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handlecloseModal = () => {
        setShowProfilForm(false);
        setRefreshMenu(prev => !prev);
    }
    const handlecloseModaldelete = () => {
        setShowUserOfProfil(false);
        setRefreshMenu(prev => !prev);
    }


    return (
        <div className="ProfilManagerContent">
            <div className="btn-addContent">
                <button onClick={ProfilFormModal}><CirclePlus /><span>Nouveau Profil</span></button>
            </div>
            <div className="ligne"></div>
            <div className="ProfilContent">
                <div className="ProfilTitle">
                    <h1>Profil Utilisateur</h1>
                </div>
                <div className="ProfilListContent">
                    {
                        Profils.map((profil, index) =>
                            <div className="ProfilList" key={index}>
                                <div className="ProfilList-name">
                                    <span className="profilicon">
                                        <FontAwesomeIcon icon={faUserTie}></FontAwesomeIcon><span className="profilname">{profil.ProfilName}</span>
                                    </span>
                                    <span>
                                        <span className="faEllipsisVerticalContent" onClick={() => OpenProfilmenu(profil.ProfilID)}><FontAwesomeIcon icon={faEllipsisVertical} className="faEllipsisVertical"></FontAwesomeIcon></span>
                                        <span className="Profilmenu" onClick={() => OpenProfilmenu(profil.ProfilID)} ref={profilMenuRef}>

                                            {(SeclecedProfilID === profil.ProfilID) && (
                                                <ul className="Profilmenulist"  >
                                                    <li className="updateIcon" onClick={() => AddUserToProfil(profil)}><span><FontAwesomeIcon icon={faUser}></FontAwesomeIcon></span>Utilisateurs({UsersCount})</li>
                                                    <li className="updateIcon" onClick={() => UpdateProfil(profil)}><span><FontAwesomeIcon icon={faPencil}></FontAwesomeIcon></span>Modifier</li>
                                                    <li className="deleteIcon" onClick={() => DeleteProfil(profil.ProfilID)}><span><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon></span>Supprimer</li>
                                                </ul>
                                            )}
                                        </span>
                                    </span>

                                </div>
                                <div className="ProfilList-permissions">
                                    {
                                        profil.Permissions.length > 0 ? (
                                            profil.Permissions.map((perm, key) =>
                                                <span className="permissions" key={key}>
                                                    <FontAwesomeIcon icon={faThumbtack}></FontAwesomeIcon><span>{perm}</span>
                                                </span>
                                            )
                                        ) : (
                                            <span className="text-muted">Aucune permission</span>
                                        )
                                    }
                                </div>
                            </div>
                        )
                    }
                </div>
            </div>

            {ShowUserOfProfil && <UserOfProfile Profil={ProfilLink} closeModaldelete={handlecloseModaldelete} />}
            {ShowProfilDeleteconfirm && <ProfilConfirmdeleted setProfil={setProfil} ProfilToDelete={ProfilToDelete} setrefreshProfils={() => setrefreshProfils(prev => !prev)} closeModaldelete={() => setShowProfilDeleteconfirm(false)} />}
            {ShowProfilForm && <ProfilForm ProfilToUpdate={ProfilToUpdate} setrefreshProfils={() => setrefreshProfils(prev => !prev)} closeModal={handlecloseModal} setRefreshMenu={() => setRefreshMenu(prev => !prev)} />}

        </div>
    )
}