// src/hooks/useLogout.js
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const useLogout = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState(null);

  const handleLogout = () => {
    const customer = localStorage.getItem("customer");

    if (!customer) return;

    axios
      .post("http://localhost:80/CecilehorizonDigitAPI/config/logout", {
        withCredentials: true,
      })
      .then((response) => {
        if (response.data.Status === 0) {
          setMessage(response.data.Message);
          setMessageType("success");

          localStorage.removeItem("customer");
          navigate("/login"); // Redirige vers la page de connexion
        }
      })
      .catch((error) => {
        setMessage("Erreur lors de la déconnexion.");
        setMessageType("error");
      });
  };

  return { handleLogout, message, messageType, setMessage };
};

export default useLogout;
