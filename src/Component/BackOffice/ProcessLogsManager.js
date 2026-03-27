import "../../Style/BackOffice/OrderManager.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSearch} from "@fortawesome/free-solid-svg-icons"
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import ButtonLoader1 from "./ButtonLoader1";
import axios from "axios";
import Pagination from "./Pagination";


export default function ProcessLogsManager() {
    const [ProcessLogs, setProcessLogs] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [query, setquery] = useState();
    const [loading, setloading] = useState(false);
    const searchRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);                                // fonction qui stock la page actuelle
    const itemsPerPage = 10;                                                         //nombre de produit par page

    // Calculer les indices de début et de fin
    const indexOfLastItem = currentPage * itemsPerPage;                             // l'indice du dernier element de la page actuelle
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;                        // l'indice du premier element de la page actuelle
    const currentPageItems = ProcessLogs.slice(indexOfFirstItem, indexOfLastItem);     //extraire du tableau de produit les element actuel a afficher 
    const totalPages = Math.ceil(ProcessLogs.length / itemsPerPage);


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
            handlefindProcessLogs(value);
        } else {
            GetProcessLogs();
        }

    }


    //-------Order Datas--------------------------

    const GetProcessLogs = () => {

        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getProcessLogs', {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setProcessLogs(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setProcessLogs([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        GetProcessLogs();
    }, []);

    //-------chercher live d'une commande avec le numero du destinataire dans le bd
    const handlefindProcessLogs = (query) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findProcessLogs/${query}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setProcessLogs(token);
                            // setquery([]);
                        } catch (e) {

                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setProcessLogs([]);
                    console.log("No Data :", Response.data);
                } else {
                    console.log("Probleme :", Response.data);
                }
            });
    }


    //-------chercher click sur search d'une commande avec le numero du destinataire dans le bd
    const handlefindProcessLogsSearch = (query) => {
        setloading(true);
        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findProcessLogs/${query}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setProcessLogs(token);
                            // setquery([]);
                        } catch (e) {

                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setProcessLogs([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            }).finally(() => {
                setloading(false);
            });

    }

    const handleSubmitsearch = (e) => {
        e.preventDefault();
        if (query.trim() !== "") {

            handlefindProcessLogsSearch(query);
        }
    };


    return (
        <div className="ProductManagerContent">
            <div className="OrderManagerHeader">
                <div className="Btn_content">
                    <div className='input-search-contentProduct' >
                        <form onSubmit={handleSubmitsearch}>
                            <div className="input-searchProduct" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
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
            </div>
            <div className="ligne"></div>


            <div className="productListContent">
                <table>
                    <thead>
                        <tr>
                            <th>CLIENT</th>
                            <th>ETAPE</th>
                            <th>COMMISSIONS REUISSIS</th>
                            <th>COMMISSIONS EN ECHEC</th>
                            <th>MESSAGE</th>
                            <th>STATUS</th>
                            <th>DATE</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentPageItems.length > 0 ? (
                            currentPageItems.map((ProcessLog) => (

                                <tr key={ProcessLog.LogID}>

                                    <td>{ProcessLog.CustomerID} </td>
                                    <td>{ProcessLog.Step}</td>
                                    <td>{ProcessLog.SuccessCount}</td>
                                    <td>{ProcessLog.FailedCount}</td>
                                    <td>{ProcessLog.Message}</td>
                                    <td><span className="satus" style={{ backgroundColor: ProcessLog.Status === 'ECHEC' ? '#ffa94d' : '#28a745' }}>{ProcessLog.Status}</span></td>
                                    <td>{ProcessLog.CreatedAt}</td>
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

        </div>
    )
}