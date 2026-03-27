import "../../Style/BackOffice/CustomerAccountManager.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faInfo, faInfoCircle, faPencil, faSearch, faSyncAlt, faTrash } from "@fortawesome/free-solid-svg-icons"
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import ButtonLoader1 from "./ButtonLoader1";
import axios from "axios";
import { EllipsisVertical, Filter, FolderOpen, ListFilter } from "lucide-react";
import Pagination from "./Pagination";
import SuspendAccount from "./SuspendAccount";
import ResetPIN from "./ResetPIN";

export default function CustomerAccountManager() {
    const [Accounts, setAccounts] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [query, setquery] = useState();
    const [loading, setloading] = useState(false);
    const [ModalSuspended, setModalSuspended] = useState(false);
    const [ModalResetPIN, setModalResetPIN] = useState(false);
    const [AccountToSuspended, setAccountToSuspended] = useState();
    const [AccountToResetPIN, setAccountToResetPIN] = useState();
    const [refreshAccountList, setrefreshAccountList] = useState(false);               // fonction qui stock la page actuelle
    const [SeclecedAccountID, setSeclecedAccountID] = useState(null);
    const AccountMenuRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);                                // fonction qui stock la page actuelle
    const itemsPerPage = 10;                                                         //nombre de produit par page

    // Calculer les indices de début et de fin
    const indexOfLastItem = currentPage * itemsPerPage;                             // l'indice du dernier element de la page actuelle
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;                        // l'indice du premier element de la page actuelle
    const currentPageItems = Accounts.slice(indexOfFirstItem, indexOfLastItem);     //extraire du tableau de produit les element actuel a afficher 
    const totalPages = Math.ceil(Accounts.length / itemsPerPage);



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
            handlefindAccount(value);
        } else {
            GetAccount('All');
        }

    }
    const handleFilter = (event) => {
        const value = event.target.value;
        const name = event.target.name;
        if (name === 'filter' && value !== '') {
            GetAccount(value);
        }

    }

    //-------Account Datas--------------------------

    const GetAccount = (value) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getAccountData/${value}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setAccounts(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setAccounts([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        GetAccount('All');

    }, [refreshAccountList]);

    //-------chercher le nom du produit dans le bd

    const handlefindAccount = (query) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findAccount/${query}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setAccounts(token);
                            // setquery([]);
                        } catch (e) {

                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setAccounts([]);
                    console.log("No Data :", Response.data);
                } else {
                    console.log("Probleme :", Response.data);
                }
            });
    }

    const handlefindAccountsearch = (query) => {
        setloading(true);

        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findAccount/${query}`, {
                withCredentials: true
            }).then(
                function (Response) {
                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);

                                setAccounts(token);
                                // setquery([]);
                            } catch (e) {

                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else if ((Response.data.Status === 1)) {
                        setAccounts([]);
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
            handlefindAccountsearch(query);
        }
    };



    const OpenCategoriemenu = (AccountID) => {
        setSeclecedAccountID(SeclecedAccountID === AccountID ? null : AccountID);
    }

    const handleResetPIN = (Account) => {
        setModalResetPIN(true);
        setAccountToResetPIN(Account);
    }

    const handleSuspendAccount = (Account) => {
        setAccountToSuspended(Account);
        setModalSuspended(true);

    }


    const handleMenuclickOutside = (event) => {
        if (AccountMenuRef.current && !AccountMenuRef.current.contains(event.target) && !event.target.closest(".btn_option") && !event.target.closest("li")) {
            setSeclecedAccountID(null);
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
        if (ModalSuspended) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [ModalSuspended]);


    return (
        <div className="CustomerAccountManagerContent">
            <div className="CustomerAccountManagerHeader">

                <div className='input-search-contentAccount' >
                    <form onSubmit={handleSubmitsearch}>
                        <div className="input-searchAccount" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                            <input
                                type="search"
                                name="search"
                                value={query}
                                placeholder="Entrer le nom du produit"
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
                    </form>
                </div>
            </div>
            <div className='input-search-contentAccount1' >
                <form onSubmit={handleSubmitsearch}>
                    <div className="input-searchAccount" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                        <input
                            type="search"
                            name="search"
                            value={query}
                            placeholder="Entrer le nom du produit"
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
                </form>
            </div>
            <div className="flterAccount">
                <label htmlFor="filter"><span>Filter</span><ListFilter color="gray" size={20} /></label>
                <select id="filter" onChange={handleFilter} name="filter">
                    <option value=''>--select--</option>
                    <option value='All'>Tous</option>
                    <option value='Suspended'>Suspendus</option>
                    <option value='UnSuspended'>Non Suspendus</option>
                </select>
            </div>
            <div className="AccountListContent">
                <div className="AccountListContentTable">
                    <table>
                        <thead>
                            <tr>
                                <th>NOM </th>
                                <th>TELEPHONE</th>
                                <th>EMAIL</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentPageItems.length > 0 ? (
                                currentPageItems.map((Account) => (
                                    <tr key={Account.AccountID}>
                                        <td className="AccountName">{Account.CustomerName}</td>
                                        <td>{Account.CustomerPhone}</td>
                                        <td>{Account.Email}</td>
                                        <td><span className="status" style={{ backgroundColor: Account.Suspended === 1 ? '#ffa94d' : '#28a745' }}>{Account.Suspended === 0 ? 'Enable' : 'Suspended'}</span></td>
                                        <td id="option" className="Accountoption">
                                            <span className="btn_option" onClick={() => OpenCategoriemenu(Account.AccountID)}>
                                                <EllipsisVertical className="EllipsisVerticalmenu" />
                                            </span>
                                            <span className="Accountmenu" onClick={() => OpenCategoriemenu(Account.AccountID)} ref={AccountMenuRef}>

                                                {(SeclecedAccountID === Account.AccountID) && (
                                                    <ul className="Accountmenulist"  >
                                                        <li className="AccountIcon" onClick={() => handleSuspendAccount(Account)}><span><FontAwesomeIcon icon={faPencil}></FontAwesomeIcon></span>{Account.Suspended === 0 ? 'Suspendre' : 'Activer'}</li>
                                                        <li className="AccountIcon" onClick={() => handleResetPIN(Account)}><span><FontAwesomeIcon icon={faSyncAlt}></FontAwesomeIcon></span>Reset PIN</li>
                                                        <li className="AccountIcon" onClick={() => handleResetPIN(Account.AccountID)}><span><FontAwesomeIcon icon={faInfoCircle}></FontAwesomeIcon></span>Consulter</li>
                                                    </ul>
                                                )}
                                            </span>
                                        </td>
                                    </tr>
                                ))) :
                                <tr>
                                    <td colSpan="5" className="vide">VIDE</td>
                                </tr>
                            }
                        </tbody>

                    </table>
                </div>

                <div className="pagination">
                    <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />
                </div>
            </div>



            {ModalResetPIN && <ResetPIN AccountToReset={AccountToResetPIN}  closeModalResetPIN={() => setModalResetPIN(false)} />}
            {ModalSuspended && <SuspendAccount AccountToSuspended={AccountToSuspended} setrefreshAccountList={() => setrefreshAccountList(prev => !prev)} closeModalSuspended={() => setModalSuspended(false)} />}
        </div>
    )
}