import '../Style/UserDashbord.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownLong, faSackDollar, faScaleBalanced, faUsers } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from 'react';
import axios from 'axios';
import { decryptData } from './Decryptdata';
import { useNavigate } from 'react-router-dom';

export default function UserDashbord({customers}) {
    const customerSession = localStorage.getItem('customer');
    const [CustomerIDSession, setCustomerIDSession] = useState();
    const [CustomerLeftChild, setCustomerLeftChild] = useState([]);
    const [CustomerRightChild, setCustomerRightChild] = useState([]);
    const navigate = useNavigate();

    let nbRight = CustomerRightChild.length;
    let nbLeft = CustomerLeftChild.length;

    let ReserveRight = nbRight > nbLeft ? nbRight - nbLeft : 0;
    let ReserveLeft  = nbLeft > nbRight ? nbLeft - nbRight : 0;
    let Equilibre    = nbLeft > nbRight ?  nbRight : nbLeft;

    useEffect(() => {
        if (customerSession) {
            const customerSession1 = JSON.parse(customerSession);
            const CustomerSessionID = customerSession1.CustomerID;
            setCustomerIDSession(CustomerSessionID);

        }
    }, []);

    //------- Get left Customer child--------------------------

    const GetLeftChild = (value) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/GetLeftChild/${value}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setCustomerLeftChild(token);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    setCustomerLeftChild([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    //------- Get Right Customer child--------------------------

    const GetRightChild = (value) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/GetRightChild/${value}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setCustomerRightChild(token);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    setCustomerRightChild([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        if (CustomerIDSession) {
            GetLeftChild(CustomerIDSession);
            GetRightChild(CustomerIDSession);
        }
    }, [CustomerIDSession]);
    

    const handleWithdrawOpen =() => {
        navigate('/WithdrawPage');
    };


    return (
        <div className="UserDashbord">
            <div class="stats-grid">
                <div class="stat-card green">
                    <h3> <FontAwesomeIcon icon={faSackDollar} style={{ color: "green" }} /> Solde</h3>
                    <p>${customers.Balance}</p>
                </div>
                <div class="stat-card blue">
                    <h3> <FontAwesomeIcon icon={faScaleBalanced} style={{ color: "blue" }} /> Equilibrés</h3>
                    <p>{Equilibre}</p>
                </div>
                <div class="stat-card">
                    <h3><FontAwesomeIcon icon={faUsers} /> Clients Gauche</h3>
                    <p>{CustomerLeftChild.length}</p>
                    <span class="reserve">Réserve : {ReserveLeft}</span>
                </div>
                <div class="stat-card">
                    <h3><FontAwesomeIcon icon={faUsers} /> Clients Droite</h3>
                    <p>{CustomerRightChild.length}</p>
                    <span class="reserve">Réserve : {ReserveRight}</span>
                </div>
            </div>

            <button class="cta-btn" onClick={handleWithdrawOpen} disabled={customers.Balance <= 0 && true}  style={{ cursor: customers.Balance <= 0 ? "not-allowed" : "pointer" , backgroundColor: customers.Balance <= 0 && "#80b8f5"}}><FontAwesomeIcon icon={faDownLong} />  Rétirez des fonds</button>
        </div>
    );
}