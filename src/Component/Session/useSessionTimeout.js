import { useEffect } from "react";
import axios from "axios";

const useSessionTimeout = (logoutCallback, checkInterval = 60000, inactivityTime = 15 * 60 * 1000) => {
  useEffect(() => {
    let timeout;
    let lastActivity = Date.now();

    // Détecter l'activité utilisateur
    const resetTimer = () => {
      lastActivity = Date.now();
    };

    // Écouter les événements utilisateur
    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keypress", resetTimer);
    window.addEventListener("click", resetTimer);
    window.addEventListener("scroll", resetTimer);

    // Vérifier la session toutes les minutes
    const checkSession = async () => {
      try {
        const response = await axios.get("http://localhost:80/CecilehorizonDigitAPI/config/update_session.php");
        if (response.data.status === "logout") {
          logoutCallback();
        }
      } catch (error) {
        console.error("Erreur de vérification de session :", error);
      }
    };

    // Démarrer la vérification en boucle
    const interval = setInterval(() => {
      if (Date.now() - lastActivity > inactivityTime) {
        logoutCallback();
      } else {
        checkSession();
      }
    }, checkInterval);

    // Nettoyage des écouteurs d’événements
    return () => {
      clearInterval(interval);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keypress", resetTimer);
      window.removeEventListener("click", resetTimer);
      window.removeEventListener("scroll", resetTimer);
    };
  }, [logoutCallback, checkInterval, inactivityTime]);
};

export default useSessionTimeout;
