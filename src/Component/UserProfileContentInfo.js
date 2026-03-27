import React, { useEffect, useState } from "react";
import "../Style/UserProfileContentInfo.css";
// import profilImage from '../Assetes/images.jpeg';
import axios from "axios";
import { decryptData } from "./Decryptdata";
import { useNavigate } from "react-router-dom";
import ChangePassword from "./ChangePassword";
import UpdateUserInfos from "./UpdateUserInfos";

export default function UserProfileContentInfo() {
  const [customers, setCustomers] = useState([]);
  const customerSession = localStorage.getItem('customer');
  const [SessionCustomerID, setSessionCustomerID] = useState();
  const [IsSessionActive, setIsSessionActive] = useState(false);
  const [ProfilUpdated, setProfilUpdated] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [SaveMessage, setSaveMessage] = useState('');
  const [loading, setloading] = useState(false);
  const [ShowChangePassword, setShowChangePassword] = useState(false);
  const [ShowUpdateInfos, setShowUpdateInfos] = useState(false);
  const [DefaultProfil, setDefaultProfil] = useState('./ProfilImages/DeaultProfil.png');
  const [refresh, setrefresh] = useState(false);

  useEffect(() => {
    if (customerSession) {
      setIsSessionActive(true);
      const customerSession1 = JSON.parse(customerSession);
      const SessionCustomerID = customerSession1.CustomerID;
      setSessionCustomerID(SessionCustomerID);
    } else {
      setIsSessionActive(false);
    }
  }, []);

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
      setProfilUpdated(false);
    }

  }, [SessionCustomerID, ProfilUpdated, refresh]);

  //---Changer la photo de profil----------------------------------------

  const handleChangePhoto = (e) => {

    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();

    if (file) {
      formData.append("profilImage", file);
      formData.append("CustomerID", SessionCustomerID);
      setloading(true);
    }

    try {

      axios.post('http://localhost:80/CecilehorizonDigitAPI/config/postProfilImage/', formData, {
        withCredentials: true, // important ici
      }).then(

        function (response) {

          if (response.data.Status === 0) {
            setProfilUpdated(true);
            //setCustomers((prev) => ({ ...prev, profilImage: response.profilImage }));

          } else if (response.data.Status === 1) {
            setSaveMessage('Une erreur s\'est produte, veuillez reessayer');
            setShowMessage(true);
            setTimeout(() => {
              setShowMessage(false);
            }, 3000);
          }

        }
      ).finally(() => {
        setloading(false);
      });

    } catch (error) {
      alert("Erreur d'envoi : " + error.message);
    }
  };
  const navigate = useNavigate();
  const handle = () => {
    // Redirige vers la page de traitement
    navigate("/Felicitation");
  }


  const handleChangePassword = () => {
    setShowChangePassword(true);

  }
  const handleUpdateIfos = () => {
    setShowUpdateInfos(true);

  }

  useEffect(() => {
    document.body.classList.remove("no-scroll");
    if (ShowChangePassword || ShowUpdateInfos) {
      document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
    } else {
      document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
    }

    return () => {
      document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
    };
  }, [ShowChangePassword, ShowUpdateInfos]);

  return (
    <div className="profileUser-container">
      {customers &&
        (<div className="profileUser-card">
          <div className="profileUser-photo-section">
            <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${customers.ProfilImage ? customers.ProfilImage.replace('./', '') : DefaultProfil.replace('./', '')}`} alt="Profil" className="profileUser-photo" />
            <label htmlFor="photo-upload" className="photo-upload-btn">
              Changer la photo
            </label>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              onChange={handleChangePhoto}
              style={{ display: "none" }}
              name="file"
            />
          </div>

          <div className="profileUser-info">
            <div className="info-item">
              <span><strong>User Name:</strong></span><span>{customers.UserName}</span>
            </div>

            <div className="info-item">
              <span><strong>Email:</strong></span><span>{customers.Email}</span>
            </div>

            <div className="info-item">
              <span><strong>Téléphone:</strong></span><span>{customers.CustomerPhoneNumber}</span>
            </div>
            {customers.Level >= 1 && <span>
              <div className="info-item">
                <span><strong>Nom:</strong></span><span>{customers.CustomerName}</span>
              </div>

              <div className="info-item">
                <span><strong>Pays:</strong></span><span>{customers.Country}</span>
              </div>
              <div className="info-item">
                <span><strong>Ville:</strong></span><span>{customers.City}</span>
              </div>
              <div className="info-item">
                <span><strong>Adresse:</strong></span> <span>{customers.Adresse}</span>
              </div>
              <div className="info-item">
                <span><strong>Code Postal:</strong></span><span>{customers.CodePostal}</span>
              </div>
              <div className="info-item">
                <span><strong>Genre:</strong></span><span>{customers.Genre}</span>
              </div>
              <div className="info-item">
                <span><strong>Date de Naissance:</strong></span><span>{customers.DateNaissance}</span>
              </div>
            </span>}
          </div>

          <div className="profileUser-actions">
            {customers.Level >= 1 && <button className="btn edit-btn" onClick={handleUpdateIfos}>Modifier mes infos</button>}
            <button className="btn password-btn" onClick={handleChangePassword}>Changer le mot de passe</button>
          </div>

        </div>)}
      {ShowChangePassword && <ChangePassword CustomerID={SessionCustomerID} closeModalchangePassword={() => setShowChangePassword(false)} />}
      {ShowUpdateInfos && <UpdateUserInfos CustomerID={SessionCustomerID} setrefresh={() => setrefresh(prev => !prev)} closeModalUpdateUserInfos={() => setShowUpdateInfos(false)} />}
    </div>
  );
}


