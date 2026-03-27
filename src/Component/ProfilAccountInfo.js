import Footer from "./Footer";
import StepProgressHeader from "./StepProgress-Header";
import '../Style/ProfilAccountInfo.css';
// import profilImage from '../Assetes/images.jpeg';
import React, { useEffect, useRef, useState } from "react";
import UserDashbord from "./UserDashbord";
import TransactionHistory from "./TransactionHistory";
import { decryptData } from "./Decryptdata";
import axios from "axios";
import UserTree from "./UserTree";
import { Copy, LucideCopy, LucideCopyCheck } from "lucide-react";

export default function ProfilAccountInfo() {
  const customerSession = localStorage.getItem('customer');

  const [SessionCustomerID, setSessionCustomerID] = useState();
  const [IsSessionActive, setIsSessionActive] = useState(false);
  const [focus, setFocus] = useState(1);
  const IsProfilProviderRef = useRef(true);
  const [customers, setCustomers] = useState([]);
  const [DefaultProfil, setDefaultProfil] = useState('./ProfilImages/DeaultProfil.png');
  const [copy, setCopy] = useState(false);
  const [hover, setHover] = useState(false);

  React.useEffect(() => {
    if (customerSession) {
      setIsSessionActive(true);
      const customerSession1 = JSON.parse(customerSession);
      const SessionCustomerID = customerSession1.CustomerID;
      setSessionCustomerID(SessionCustomerID);
    } else {
      setIsSessionActive(false);
    }
  }, []);

  const handlefocus = (index) => {
    setFocus(index);
  }


  //-------Customer Datas--------------------------

  const GetCustomerInfos = (value) => {

    axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getCustomerData/${value}`, {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              setCustomers(token);

            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else if (Response.data.Status === 1) {
          setCustomers([]);
        } else {
          console.log("No Data :", Response.data);
        }
      });
  }

  useEffect(() => {
    if (SessionCustomerID) {
      GetCustomerInfos(SessionCustomerID);
    }

  }, [SessionCustomerID]);


  //------------copy matricule presse papier
  const handlecopyMat = (text) => {
    if (!document.hasFocus()) {
      alert("Cliquez d'abord sur la page");
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      setCopy(true);

      setTimeout(() => {
        setCopy(false);
      }, 2000);
    }
    )
      .catch((err) => {
        console.error("Erreur de copie :", err);
      });
  }





  return (
    <div className="ProfilAccountInfo">
      <div className="ProfilAccount-Header">
        <StepProgressHeader IsSessionActive={IsSessionActive} SessionCustomerID={SessionCustomerID} IsProfilProviderRef={IsProfilProviderRef.current} />
      </div>
      <div className="ProfilAccount-body">
        <div class="profile-container">
          <div class="profile-header">
            <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${customers.ProfilImage ? customers.ProfilImage.replace('./', '') : DefaultProfil.replace('./', '')}`} alt="Profil" className="profileUser-photo" />
            <div>
              <h2>{customers.UserName}</h2>
              <div className="MatContent">
                <p>Matricule : {customers.SponsorID}</p>
                <span
                  className="copy"
                  onClick={()=>handlecopyMat(customers.SponsorID)}
                  onMouseEnter={() => setHover(true)}
                  onMouseLeave={() => setHover(false)}
                >
                  {hover && <span className="tooltip">Copy</span>}
                  {copy ? <LucideCopyCheck className="CopyCheck" /> : <LucideCopy />}
                  
                </span>
              </div>

            </div>
          </div>

          <div className="menu-wrapper">
            <div className="Profil-menu-Content">
              <div className={`profilmenu ${focus === 1 ? "menuFocus" : "profilmenu"}`} onClick={() => handlefocus(1)}>Compte</div>
              <div className={`profilmenu ${focus === 2 ? "menuFocus" : "profilmenu"}`} onClick={() => handlefocus(2)}>Historique</div>
              <div className={`profilmenu ${focus === 3 ? "menuFocus" : "profilmenu"}`} onClick={() => handlefocus(3)}>Mon Equipe</div>
              <div className={`profilmenu ${focus === 4 ? "menuFocus" : "profilmenu"}`} onClick={() => handlefocus(4)}>Autres</div>
            </div>
          </div>
          <div className="ProfilAccountInfo-contener">
            {focus === 1 && <UserDashbord customers={customers} />}
            {focus === 2 && <TransactionHistory />}
            {focus === 3 && <UserTree />}
          </div>
        </div>

      </div>
      <div className="ProfilAccount-footer">
        <Footer />
      </div>
    </div>
  );
}