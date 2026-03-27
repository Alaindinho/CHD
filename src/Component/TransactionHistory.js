import "../Style/TransactionHistory.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { ListFilter } from "lucide-react";
import { decryptData } from "../Component/Decryptdata";
import Pagination from "../Component/BackOffice/Pagination";

export default function TransactionHistory() {
    const [transactions, setTransactions] = useState([]);
    const [loading, setloading] = useState(false);
    const [refreshProductList, setrefreshProductList] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);                                // fonction qui stock la page actuelle
    const [SessionCustomerID, setSessionCustomerID] = useState();                                // fonction qui stock la page actuelle
    const itemsPerPage = 10;
    const customerSession = localStorage.getItem('customer');

    // Calculer les indices de début et de fin
    const indexOfLastItem = currentPage * itemsPerPage;                             // l'indice du dernier element de la page actuelle
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;                        // l'indice du premier element de la page actuelle
    const currentPageItems = transactions.slice(indexOfFirstItem, indexOfLastItem);     //extraire du tableau de produit les element actuel a afficher 
    const totalPages = Math.ceil(transactions.length / itemsPerPage);

    React.useEffect(() => {
        if (customerSession) {
            const customerSession1 = JSON.parse(customerSession);
            const SessionCustomerID = customerSession1.CustomerID;
            setSessionCustomerID(SessionCustomerID);
        }
    }, []);


    const handleFilter = (event) => {
        const value = event.target.value;
        const name = event.target.name;
        if (name === 'filter' && value !== '') {
            GetTransactions(value);
        }

    }

    //-------Transactions Datas--------------------------

    const GetTransactions = (value) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getTransactionData/${value}/${SessionCustomerID}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setTransactions(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setTransactions([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        if (SessionCustomerID) {
           GetTransactions('All'); 
        }
        
    }, [SessionCustomerID, refreshProductList]);



    return (
        <div className="ProductManagerContent">

            <div className="filterProduct">
                <label htmlFor="filter"><span>Filter</span><ListFilter color="gray" size={30} /></label>
                <select id="filter" onChange={handleFilter} name="filter">
                    <option value=''>--select--</option>
                    <option value='All'>Tous</option>
                    <option value='In'>Achat</option>
                    <option value='Out'>Retrait</option>
                </select>
            </div>
            <div className="transactionListContent">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>AMOUNT</th>
                            <th>DATE</th>
                            <th>DIRECTION</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentPageItems.length > 0 ? (
                            currentPageItems.map((transaction) => (
                                <tr key={transaction.TransactionID}>
                                    <td>{transaction.PaiementID}</td>
                                    <td>{transaction.Amount}</td>
                                    <td>{transaction.TransactionDate}</td>
                                    <td><span className="Direction" style={{ backgroundColor: transaction.Direction === 0 ? ' #28a745' : transaction.Direction === 1 ? ' #ffa94d' : ' #f44336' }}>{transaction.Direction === 0 ? <span>IN</span> : transaction.Direction === 1 ? <span>OUT</span> : <span>REJETE</span>}</span></td>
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
    )
}