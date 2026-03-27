import "../../Style/Dashboard/Dashboard.css";
import LineChart from "./LineChart";
import DoughnutChart from "./DoughnutChart";
import TransactionsTable from "./TransactionsTable";
import NewReferrals from "./NewReferrals";
import { transactions, newReferrals } from "./data";
import CountUp from "react-countup";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoneyBill1, faSackDollar, faShop, faUsers } from "@fortawesome/free-solid-svg-icons";
import { decryptData } from "../Decryptdata";
import axios from "axios";

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [CA, setCA] = useState(0);
  const [Commission, setCommission] = useState(0);
  const [Vente, setVente] = useState(0);
  const [NombreFilleuls, setNombreFilleuls] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [newReferrals, setNewReferrals] = useState([]);
  const [changeCA, setChangeCA] = useState();
  const [changeSale, setChangeSale] = useState();

  // ✅ Fonction pour calculer le chiffre d'affaire
  const getChiffreAffaire = () => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getChiffreAffaire', {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              setCA(token);

            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
        }
      });
  };


  // ✅ Fonction pour calculer les commissions
  const getCommissions = () => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getCommissions', {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              setCommission(token);

            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
        }
      });
  };

  // ✅ Fonction pour calculer les ventes
  const getTotalVentes = () => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getTotalVentes', {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              setVente(token);

            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
        }
      });
  };

  // ✅ Fonction pour calculer les filleuls
  const getNombreFilleuls = () => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getNombreFilleuls', {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              setNombreFilleuls(token);

            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
        }
      });
  };

  
  // ✅ Fonction pour recuperer les 10 derniere transactions
  const getLastTransaction = () => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getLastTransaction', {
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

            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
          setTransactions([])
        }
      });
  };

   // ✅ Fonction pour recuperer les 10 derniere fillieuls
  const getLastChild = () => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getLastChild', {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              setNewReferrals(token);
            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
          setNewReferrals([])
        }
      });
  };

  // ✅ variation entre le mois passé et celui en cour

  const getChange = () => {
 
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getChange', {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              
              setChangeSale(token.CA.change);
              setChangeCA(token.Vente.change);
              
              
            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          console.log("No Data :", Response.data);
          setNewReferrals([])
        }
      });
  };

  useEffect(() => {
    getLastTransaction();
    getChange();
    getChiffreAffaire();
    getCommissions();
    getTotalVentes();
    getNombreFilleuls();
    getLastChild();
  }, []);

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>
      <div className="header">
        <h1>Tableau de bord</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Mode clair" : "Mode sombre"}
        </button>
      </div>

      <div className="dashboard-Body">
        <div className="dashboard-Body-left">
          <div className="card-Content">
            <div className="card-left">
              <span className="card-icon"><h3>Chiffre d'affaire</h3><span><FontAwesomeIcon icon={faMoneyBill1}></FontAwesomeIcon></span></span>

              <p className="value">
                <CountUp end={CA} duration={1.5} separator=" " />
                 <span>{('Chiffre d\'affaire en $').includes("$") && " $"}</span>
              </p>
              <span className="increase">{changeCA > 0 ? '↑' : '↓'} {changeCA}% par rapport au mois dernier</span>
            </div>

            <div className="card-left">
              <span className="card-icon"><h3>Nombre de filleuls</h3><span><FontAwesomeIcon icon={faUsers}></FontAwesomeIcon></span></span>

              <p className="value">
                <CountUp end={NombreFilleuls} duration={1.5} separator=" " />
                <span>{('Nombre de filleuls').includes("$") && " $"}</span>
              </p>
              <span className="increase">↑ 7.8% par rapport au mois dernier</span>
            </div>
          </div>

          <div className="card-ContentPhone">
            <div className="card-left">
              <span className="card-icon"><h3>Commissions</h3><span><FontAwesomeIcon icon={faSackDollar}></FontAwesomeIcon></span></span>

              <p className="value">
                <CountUp end={Commission} duration={1.5} separator=" " />
                 <span>{('Commissions en $').includes("$") && " $"}</span>
              </p>
              <span className="increase">↑ 5.4% par rapport au mois dernier</span>
            </div>

            <div className="card-left">
              <span className="card-icon"><h3>Total des ventes</h3><span><FontAwesomeIcon icon={faShop}></FontAwesomeIcon></span> </span>

              <p className="value">
                <CountUp end={Vente} duration={1.5} separator=" " />
                 <span>{('Total des ventes').includes("$") && " $"}</span>
              </p>
              <span className="increase">{changeSale > 0 ? '↑' : '↓'} {changeSale} % par rapport au mois dernier</span>
            </div>
          </div>

          <div className="chart-card">
            <h3>Ventes par jour</h3>
            <LineChart />
          </div>
          <div className="LastTransaction">
            <TransactionsTable data={transactions} />
          </div>
        </div>


        <div className="dashboard-Body-right">
          <div className="card-ContentDesc">
            <div className="card-left">
              <span className="card-icon"><h3>Commissions</h3><span><FontAwesomeIcon icon={faSackDollar}></FontAwesomeIcon></span></span>

              <p className="value">
                <CountUp end={Commission} duration={1.5} separator=" " />
                 <span>{('Commissions en $').includes("$") && " $"}</span>
              </p>
              <span className="increase">↑ 5.4% par rapport au mois dernier</span>
            </div>

            <div className="card-left">
              <span className="card-icon"><h3>Total des ventes</h3><span><FontAwesomeIcon icon={faShop}></FontAwesomeIcon></span> </span>

              <p className="value">
                <CountUp end={Vente} duration={1.5} separator=" " />
                 <span>{('Total des ventes').includes("$") && " $"}</span>
              </p>
              <span className="increase">{changeSale > 0 ? '↑' : '↓'} {changeSale} % par rapport au mois dernier</span>
            </div>
          </div>
          <div className="chart-card">
            <h3>Répartition des commissions</h3>
            <DoughnutChart />
          </div>


          <div className="NewReferrals">
            <NewReferrals data={newReferrals} />
          </div>
          <div className="LastTransactionPhone">
            <TransactionsTable data={transactions} />
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;
