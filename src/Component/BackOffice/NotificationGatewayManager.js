import "../../Style/BackOffice/NotificationGatewayManager.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheckSquare, faSearch, faTimesSquare, faTrash } from "@fortawesome/free-solid-svg-icons"
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import ButtonLoader1 from "./ButtonLoader1";
import axios from "axios";
import { CirclePlus, EllipsisVertical } from "lucide-react";
import Pagination from "./Pagination";
import NotificationGateWayAddEdit from "./NotificationGateWayAddEdit";

export default function NotificationGatewayManager() {
    const [NotificationGateways, setNotificationGateway] = useState([]);
    const [gatewayToUpdate, setGatewayToUpdate] = useState();
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [query, setquery] = useState();
    const [loading, setloading] = useState(false);
    const [modalGateway, setShowModalGateway] = useState(false);
    const [refreshGateWay, setrefreshGateWay] = useState(false);
    const [SelectedGatewayID, setSelectedGatewayID] = useState(null);
    const NotificationGatewayMenuRef = useRef(null);
    const searchRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);                                // fonction qui stock la page actuelle
    const itemsPerPage = 10;                                                         //nombre de produit par page

    // Calculer les indices de début et de fin
    const indexOfLastItem = currentPage * itemsPerPage;                             // l'indice du dernier element de la page actuelle
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;                        // l'indice du premier element de la page actuelle
    const currentPageItems = NotificationGateways.slice(indexOfFirstItem, indexOfLastItem);     //extraire du tableau de produit les element actuel a afficher 
    const totalPages = Math.ceil(NotificationGateways.length / itemsPerPage);


    //-------input search
    const handlefocus = () => {
        setIsInputFocus(true);
    }
    const handleblur = () => {
        setIsInputFocus(false);
    }
    const handleChange = (event) => {
        const value = event.target.value;
        setquery(value);

        if (value.length > 0) {
            //rechercher des commandes sur le numero du destinataire
            handlefindGateway(value);
        } else {
            getGatewayData();
        }

    }

    //-------NotificationGateway Datas--------------------------

    const getGatewayData = () => {

        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getGatewayData', {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setNotificationGateway(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setNotificationGateway([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        getGatewayData();
    }, [refreshGateWay]);

    //-------chercher live d'une commande avec le numero du destinataire dans le bd
    const handlefindGateway = (query) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findGateway/${query}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setNotificationGateway(token);
                            // setquery([]);
                        } catch (e) {

                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setNotificationGateway([]);
                    console.log("No Data :", Response.data);
                } else {
                    console.log("Probleme :", Response.data);
                }
            });
    }


    //-------chercher click sur search d'une commande avec le numero du destinataire dans le bd
    const handlefindGatewaysearch = (query) => {
        setloading(true);

        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findGateway/${query}`, {
                withCredentials: true
            }).then(
                function (Response) {
                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);

                                setNotificationGateway(token);
                                // setquery([]);
                            } catch (e) {

                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else if ((Response.data.Status === 1)) {
                        setNotificationGateway([]);
                    } else {
                        console.log("No Data :", Response.data);
                    }
                }).finally(() => {
                    setloading(false);
                });
        }, 3000);


    }

    const handleSubmitsearch = (e) => {
        e.preventDefault();
        if (query.trim() !== "") {

            handlefindGatewaysearch(query);
        }
    };


    const OpenCategoriemenu = (NotificationGatewayID) => {
        setSelectedGatewayID(SelectedGatewayID === NotificationGatewayID ? null : NotificationGatewayID);
    }

    const handleAddGateway = () => {
        setGatewayToUpdate(null);
        setShowModalGateway(true);
    }

    const handleUpdatedGateway = (NotificationGateway) => {

        setGatewayToUpdate(NotificationGateway);
        setShowModalGateway(true);
    }


    const handleMenuclickOutside = (event) => {
        if (NotificationGatewayMenuRef.current && !NotificationGatewayMenuRef.current.contains(event.target) && !event.target.closest(".btn_option") && !event.target.closest("li")) {
            setSelectedGatewayID(null);
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleMenuclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleMenuclickOutside);
        };
    }, []);


    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (modalGateway) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [modalGateway]);



    return (
        <div className="NotificationGatewayManagerContent">
            <div className="NotificationGatewayManagerHeader">
                <div className='input-search-contentNotificationGateway' >
                    <span className="Btn-AddNotificationGateway" onClick={handleAddGateway}> <CirclePlus /><span>Ajouter un GateWay</span></span>
                    <form onSubmit={handleSubmitsearch}>
                        <div className="input-searchNotificationGateway" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                            <input
                                type="search"
                                name="search"
                                value={query}
                                placeholder="Entrer le nom du produit"
                                onChange={handleChange}
                                onFocus={handlefocus}
                                onBlur={handleblur}
                                ref={searchRef}
                                autoComplete="off"
                                required
                            />
                            <button type="submit">
                                {!loading ? <FontAwesomeIcon icon={faSearch} /> : <ButtonLoader1 />}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
            <div className="ligne"></div>
            <div className="NotificationGatewayListContent">
                <table>
                    <thead>
                        <tr>
                            <th>NOM</th>
                            <th>STATUS</th>
                            <th>DATE</th>
                            <th>OPTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentPageItems.length > 0 ? (
                            currentPageItems.map((Gateway) => (

                                <tr key={Gateway.ID}>
                                    <td>{Gateway.Name}</td>
                                    <td><span className="status">{Gateway.IsActive === 1 ? <FontAwesomeIcon icon={faCheckSquare} style={{ color: '#28a745' }}></FontAwesomeIcon> : <FontAwesomeIcon icon={faTimesSquare} style={{ color: '#ff0000' }}></FontAwesomeIcon>}</span></td>
                                    <td>{Gateway.CreatedAt}</td>
                                    <td id="option" className="NotificationGatewayoption">
                                        <span className="btn_option" onClick={() => OpenCategoriemenu(Gateway.ID)}>
                                            <EllipsisVertical className="EllipsisVerticalmenu" />
                                        </span>
                                        <span className="NotificationGatewaymenu" onClick={() => OpenCategoriemenu(Gateway.ID)} ref={NotificationGatewayMenuRef}>

                                            {(SelectedGatewayID === Gateway.ID) && (
                                                <ul className="NotificationGatewaymenulist"  >
                                                    <li className="publishIcon" onClick={() => handleUpdatedGateway(Gateway)}><span><FontAwesomeIcon icon={faCheckSquare}></FontAwesomeIcon></span>Update</li>
                                                    <li className="deleteIcon"><span><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon></span>Supprimer</li>
                                                </ul>
                                            )}
                                        </span>
                                    </td>
                                </tr>
                            ))) :
                            <tr>
                                <td colSpan="11" className="vide">VIDE</td>
                            </tr>
                        }
                    </tbody>

                </table>

            </div>
            <div className="pagination">
                <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />
            </div>

            {modalGateway && <NotificationGateWayAddEdit gateWayToUpdate={gatewayToUpdate} setrefreshGateWay={() => setrefreshGateWay(prev => !prev)} closeModalNotificationGateway={() => setShowModalGateway(false)} />}
            
        </div>
    )
}