import React, { useState, useEffect, useRef } from "react";
import Tree from "react-d3-tree";
import { decryptData } from "./Decryptdata";
import axios from "axios";

export default function UserTree() {
  const treeContainer = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  // const [treeData, setTreeData] = useState();
  const [treeData, setTreeData] = useState([{
    name: "Chargement...",
    children: []
  }]);

  const customerSession = localStorage.getItem('customer');



  React.useEffect(() => {
    if (customerSession) {
      const customerSession1 = JSON.parse(customerSession);
      const SessionCustomerID = customerSession1.CustomerID;
      getTreeData(SessionCustomerID);
    }
  }, []);



  // ✅ Fonction pour recuperer les membres de l'arbre d'un utilisateur
  const getTreeData = (CustomerID) => {
    axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getTreeData/${CustomerID}`, {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              
              const tokenfirst = JSON.parse(decrypted);
              const token = JSON.parse(tokenfirst);

              setTreeData(token);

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

  useEffect(() => {
    if (treeContainer.current) {
      const { offsetWidth, offsetHeight } = treeContainer.current;
      setDimensions({ width: offsetWidth, height: offsetHeight });
    }
  }, []);

  return (
    <div
      ref={treeContainer}
      style={{ width: "100%", height: "600px", border: "1px solid #ccc" }}
    >
      {dimensions.width > 0 && treeData && (
        <Tree
          data={[treeData]}
          translate={{ x: dimensions.width / 2, y: 100 }}
          orientation="vertical"
          zoomable={true}
          collapsible={true}
          separation={{ siblings: 1.5, nonSiblings: 2 }}
        />
      )}

    </div>
  );
}
