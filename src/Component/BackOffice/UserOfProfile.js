import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/UserOfProfile.css";
import { faPlus, faSearch, faTimes, faTrash, faUser, faUserTie } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import ButtonLoader1 from "./ButtonLoader1";
import ApiResponseToast from "./ApiResponseToast";
import ButtonLoader from "./ButtonLoader";

export default function UserOfProfile({ Profil, closeModaldelete }) {

    const [UsersProfil, setUsersProfil] = useState([]);
    const [suggestionsUser, setsuggestionsUser] = useState([]);
    const [query, setquery] = useState();
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [userFind, setuserFind] = useState([]);
    const [loading, setloading] = useState(false);
    const [loading1, setloading1] = useState(false);
    const [loading2, setloading2] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [SeclecedUser, setSeclecedUser] = useState(null);
    const RefcloseModal = useRef(null);

    // Rechercher les utilisateurs d'un profil
    const GetUsers = (Profil) => {
        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getUserOfProfil/${Profil.ProfilID}`, {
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
                            setUsersProfil(decryptedArray); // Mettre à jour l'état avec le tableau

                        } else {
                            console.log('Problème lors du parsing ou du décryptage');
                        }
                    } catch (error) {
                        console.log('Erreur de parsing JSON:', error);
                    }

                } else if (response.data.Status === 1) {
                    console.log('Erreur:', response.data.Message);

                } else if (response.data.Status === 2) {
                    console.log('Erreur:', response.data.Message);

                }
            }
        )
    }
    useEffect(() => {

        GetUsers(Profil);
    }, [Profil, userFind]);

    // Rechercher l'utilisateur a ajouter à l'aide d'un input search dynamique directement a la saisie
    const getUsersearch = (value, ProfilID) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/searchUser/${value}/${ProfilID}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setsuggestionsUser(token);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                    setsuggestionsUser([]);
                }
            }).catch(function (error) {
                console.log("Erreur lors de l'appel à l'API :", error);
            });
    }

    const handleChange = (event) => {
        const value = event.target.value;

        setquery(value);
        setsuggestionsUser([]);

        if (value.length > 0) {
            const ProfilID = Profil.ProfilID;
            getUsersearch(value, ProfilID);
        }

    }
    const handlefocus = () => {
        setIsInputFocus(true);
    }
    const handleblur = () => {
        setIsInputFocus(false);
    }
    const handlesuggestionsUser = (value) => {
        setquery(value);
        setsuggestionsUser([]);
    }


    // Rechercher l'utilisateur a ajouter
    const handlefindUser = (query) => {

        setloading(true);
        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findUser/${query}`, {
                withCredentials: true
            }).then(
                function (Response) {
                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);

                                setuserFind([token]);
                                setquery([]);
                            } catch (e) {
                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else {
                        console.log("No Data :", Response.data);
                        setuserFind([]);
                    }
                }).finally(() => {
                    setloading(false);
                });

        }, 3000);


    }

    // Ajouter l'utilisateur au profil select profil where user = user
    const AddUserToProfil = (CustomerID, ProfilID) => {
        const data = {
            "CustomerID": CustomerID,
            "ProfilID": ProfilID
        };
        setloading1(true);
        setTimeout(() => {
            axios.post('http://localhost:80/CecilehorizonDigitAPI/config/AddUserToProfil', data, {
                withCredentials: true
            }).then(
                function (response) {

                    if (response.data.Status === 0) {
                        setMessage(response.data.Message);
                        setMessageType('success');
                        setuserFind([]);

                    } else if (response.data.Status === 1) {
                        setMessage(response.data.Message);
                        setMessageType('error');

                    } else if (response.data.Status === 2) {
                        setMessage(response.data.Message);
                        setMessageType('error');

                    }
                }
            ).finally(() => {
                setloading1(false);
            }

            );
        }, 3000);

    }



    const handledeleteUser = (CustomerID, ProfilID) => {

        setSeclecedUser(SeclecedUser === CustomerID ? null : CustomerID);
        const data = {
            "CustomerID": CustomerID,
            "ProfilID": ProfilID
        };

        setloading2(true);
        setTimeout(() => {
            axios.post('http://localhost:80/CecilehorizonDigitAPI/config/deleteUser', data, {
                withCredentials: true
            }).then(

                function (response) {
                    if (response.data.Status === 0) {
                        setUsersProfil(prevUsers => prevUsers.filter(User => User.CustomerID !== CustomerID));
                        setMessage(response.data.Message);
                        setMessageType('success');

                    } else if (response.data.Status === 1) {
                        setMessage(response.data.Message);
                        setMessageType('error');

                    } else if (response.data.Status === 2) {
                        setMessage(response.data.Message);
                        setMessageType('error');

                    }
                }
            ).finally(() => {
                setloading2(false);
            });
        }, 3000);

    }

    const handleSubmitsearch = (e) => {
        e.preventDefault();
        if (query.trim() !== "") {
            handlefindUser(query);
        }
    };
    // const handleSubmitsearch = (e) => {
    //     if (e) e.preventDefault();

    //     const queryString = String(query); // Convertir en chaîne

    //     console.log("Query value:", queryString); // Vérification

    //     if (queryString.trim() !== "") {
    //         handlefindUser(queryString);
    //     } else {
    //         console.error("Query is empty or invalid:", queryString);
    //     }
    // };

    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModaldelete();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlayUserOfProfile">

            <div className="modal-contentUserOfProfile" ref={RefcloseModal}>
                <div className="static-content">
                    <div className="ProfilName"><FontAwesomeIcon icon={faUserTie}></FontAwesomeIcon><span>{Profil.ProfilName}</span></div>
                    <div onClick={closeModaldelete} className="closeModalUserOfProfile"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                </div>
                <div className="contentSeachUser">
                    <form onSubmit={handleSubmitsearch}>
                        <div className='input-search-contentUser' >

                            <div className="input-searchUser" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                                <input
                                    type="search"
                                    name="search"
                                    value={query}
                                    placeholder="Numéro de téléphone de l'utilisateur"
                                    onChange={handleChange}
                                    onFocus={handlefocus}
                                    onBlur={handleblur}
                                    autoComplete="off"
                                    required
                                />
                                <button type="submit">
                                    {!loading ? <FontAwesomeIcon icon={faSearch} /> : <ButtonLoader1 />}
                                </button>
                            </div>


                            <ul className={`suggestion-searchUser ${suggestionsUser.length === 0 ? 'empty' : ''}`} >
                                {suggestionsUser.map((suggestion, index) => (
                                    <li key={index} onClick={() => (handlesuggestionsUser(suggestion.CustomerPhoneNumber))}>{suggestion.CustomerName}</li>
                                ))}
                            </ul>
                        </div>
                    </form>
                    <div className="SeachQuery">
                        {userFind.length > 0 ?
                            (<div className="contentuserinfo">

                                <table>
                                    <thead>
                                        <tr> {/* Utilisation correcte de <tr> */}
                                            <th>Icon</th>
                                            <th>Nom</th>
                                            <th>Téléphone</th>
                                            <th>Option</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {userFind.length > 0 ? (
                                            userFind.map((user, index) =>
                                                <tr key={index}>
                                                    <td><FontAwesomeIcon icon={faUser}></FontAwesomeIcon></td>
                                                    <td>{user.CustomerName}</td>
                                                    <td>{user.CustomerPhoneNumber}</td>
                                                    <td className="trashcontent">

                                                        <button
                                                            disabled={loading1}
                                                            style={{ cursor: loading1 ? "not-allowed" : "pointer" }}
                                                            className="Btn_userAdd"
                                                            id="Btn_userAdd"
                                                            onClick={() => AddUserToProfil(user.CustomerID, Profil.ProfilID)}
                                                        >
                                                            <div className="btn-content">
                                                                <span className="btn-text">
                                                                    {!loading1 ? 'Ajouter' : 'Chargement'}
                                                                </span>
                                                                <span className="btn-loader">{loading1 && <ButtonLoader1 />}</span>
                                                            </div>
                                                        </button>
                                                    </td>
                                                </tr>
                                            )) : <tr>
                                            <td colSpan="5" className="vide">VIDE</td>
                                        </tr>

                                        }
                                    </tbody>
                                </table>

                            </div>
                            ) : null

                        }
                    </div>
                    {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}
                </div>

                <div className="ListUser">
                    <h1>Utilisateurs</h1>
                    <div className="ListUserContent">
                        <table>
                            <thead>
                                <tr> {/* Utilisation correcte de <tr> */}
                                    <th>N°</th>
                                    <th>Nom</th>
                                    <th>Téléphone</th>
                                    <th>Email</th>
                                    <th>Option</th>
                                </tr>
                            </thead>
                            <tbody>
                                {UsersProfil.length > 0 ? (
                                    UsersProfil.map((user, index) =>
                                        <tr key={index}>
                                            <td>{index}</td>
                                            <td>{user.CustomerName}</td>
                                            <td>{user.CustomerPhoneNumber}</td>
                                            <td>{user.Email}</td>
                                            <td className="trashcontent">{SeclecedUser !== user.CustomerID || !loading2 ? <FontAwesomeIcon icon={faTrash} onClick={() => handledeleteUser(user.CustomerID, Profil.ProfilID)} className="trash"></FontAwesomeIcon> : <span><ButtonLoader1 /></span>}</td>
                                        </tr>
                                    )) : <tr>
                                    <td colSpan="5" className="vide">VIDE</td>
                                </tr>

                                }
                            </tbody>
                        </table>


                    </div>

                </div>



            </div>
        </div>
    )
}