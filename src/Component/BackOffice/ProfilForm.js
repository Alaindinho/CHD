import { useEffect, useRef, useState } from "react";
import "../../Style/BackOffice/ProfilForm.css";
import { decryptData } from "../Decryptdata";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import ApiResponseToast from "./ApiResponseToast";
import ButtonLoader from "./ButtonLoader";

export default function ProfilForm({ ProfilToUpdate, setrefreshProfils, closeModal, setRefreshMenu }) {
    const [availablePermissions, setavailablePermissions] = useState([]);
    const [Permissionselect, setPermissionselect] = useState([]);
    const [profilName, setprofilName] = useState('');
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const RefcloseModal = useRef(null);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);


    const getavailablePermissions = () => {
        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/ListPermissions', {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0 && Response.data.Token) {
                    const encryptedDatas = Response.data.Token;
                    const decryptedData = decryptData(encryptedDatas);

                    if (decryptedData) {
                        try {
                            const token = JSON.parse(decryptedData);

                            setavailablePermissions(token);
                            // 🔥 Initialisation de Permissionselect avec toutes les permissions décochées
                            setPermissionselect(
                                token.map(permission => (
                                    { ...permission, checked: false })
                                )
                            );

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }

                    } else {
                        console.log('Probleme lors du décryptage');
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
        getavailablePermissions();
    }, [])

    useEffect(() => {
        setprofilName(ProfilToUpdate.ProfilName);
        if (availablePermissions.length > 0 && ProfilToUpdate) {

            setPermissionselect(
                availablePermissions.map(permission =>
                    ({ ...permission, checked: ProfilToUpdate.Permissions.includes(permission.PermissionName) })
                )
            );
        }
    }, [availablePermissions, ProfilToUpdate])


    const handlePermissionChange = (id) => {
        setPermissionselect(prevPermissionselect =>
            prevPermissionselect.map((Permission) =>
                Permission.PermissionID === id ? { ...Permission, checked: !Permission.checked } : Permission
            )
        );
    }
    const handleSelectAll = (e) => {
        const isChecked = e.target.checked;
        setPermissionselect(prevPermissions =>
            prevPermissions.map(permission => ({ ...permission, checked: isChecked }))
        );
    };


    const handleSubmitPermission = (event) => {
        setRefreshMenu();
        event.preventDefault();
        setloading(true);
        const data = {
            profilName,
            Permissions: Permissionselect.filter(permission => permission.checked).map(permission => permission.PermissionID)
        }
        setTimeout(() => {
            {
                ProfilToUpdate !== '' ? (
                    axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/UpdateProfil/${ProfilToUpdate.ProfilID}`, data, {
                        withCredentials: true
                    }).then(
                        function (response) {
                            console.log(response.data);

                            if (response.data.Status === 0) {

                                closeModal();
                                setrefreshProfils();

                                setMessage(response.data.Message);
                                setMessageType("success");

                            } else if (response.data.Status === 1) {
                                console.log("Erreur :", response.data.Message);

                                setMessage(response.data.Message);
                                setMessageType("error");

                            } else if (response.data.Status === 2) {
                                console.log("Erreur :", response.data.Message);

                            }
                        }
                    ).finally(() => {
                        setloading(false);
                    })
                ) : (
                    axios.post('http://localhost:80/CecilehorizonDigitAPI/config/AddProfil', data, {
                        withCredentials: true
                    }).then(
                        function (response) {
                            console.log('2');
                            if (response.data.Status === 0) {

                                closeModal();
                                setrefreshProfils();
                                setMessage(response.data.Message);
                                setMessageType("success");

                            } else if (response.data.Status === 1) {
                                console.log('Échec de l\'ajout du profil');
                                setMessage(response.data.Message);
                                setMessageType("error");


                            } else if (response.data.Status === 2) {
                                console.log("Erreur :", response.data.Message);
                                setMessage(response.data.Message);
                                setMessageType("error");

                            } else if (response.data.Status === 3) {
                                console.log("Erreur :", response.data.Message);
                                setMessage(response.data.Message);
                                setMessageType("error");

                            }
                        }
                    ).finally(() => {
                        setloading(false);
                    })
                )
            }

        }, 3000);



    }
    const handleFocus = () => {
        setIsInputFocus(true);
    }

    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModal();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);

    return (
        <div className="modal-overlay">

            <div className="modal-content" ref={RefcloseModal}>
                <div onClick={closeModal} className="closeModal"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>

                <div className="form-content">
                    <form onSubmit={handleSubmitPermission}>
                        <fieldset style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                            <legend> <label htmlFor="profilName">Nom du Profil</label></legend>
                            <input
                                type="text"
                                id="profilName"
                                value={profilName}
                                onChange={(e) => setprofilName(e.target.value)}
                                placeholder="Nom du Profil"
                                onFocus={handleFocus}
                                onBlur={() => setIsInputFocus(false)}
                                required
                            />
                        </fieldset>
                        <div className="Permissioncheckbox">
                            <input
                                type="checkbox"
                                onChange={(e) => handleSelectAll(e)}
                                id="selectAll"
                                checked={Permissionselect.every(permission => permission.checked)}

                            />
                            <label htmlFor="selectAll">Sélectionner Tous</label>
                        </div>

                        <div className="chekboxGroup">
                            {
                                availablePermissions.map((Permission, index) =>
                                    <div key={index} className="Permissioncheckbox">
                                        <input
                                            type="checkbox"
                                            // Elle cherche si la permission actuelle ( permission.id) est présente dans l'état permissions. 
                                            // Si elle est trouvée, elle utilise sa valeur checked. Sinon, elle est mise false par défaut.
                                            checked={Permissionselect.find(p => p.PermissionID === Permission.PermissionID)?.checked || false}
                                            onChange={() => handlePermissionChange(Permission.PermissionID)}
                                            id={`Permission ${Permission.PermissionID}`}
                                        />
                                        <label htmlFor={`Permission ${Permission.PermissionID}`}>{Permission.PermissionName}</label>
                                    </div>

                                )
                            }
                        </div>

                        <button
                            disabled={loading}
                            style={{ cursor: loading ? "not-allowed" : "pointer" }}
                            className="Btn_AddProfil"
                            id="Btn_AddProfil"
                            type="submit"
                        >
                            <div className="btn-content">
                                <span className="btn-text">
                                    {!loading ? <span>{ProfilToUpdate !== '' ? 'Modifier' : 'Ajouter'}</span> : 'Chargement'}
                                </span>
                                <span className="btn-loader">{loading && <ButtonLoader />}</span>
                            </div>
                        </button>

                        {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}


                        {/* <button className="btn_Ajouter">{ProfilToUpdate !== '' ? 'Modifier' : 'Ajouter'}</button> */}

                    </form>
                </div>


            </div>
        </div>
    )
}