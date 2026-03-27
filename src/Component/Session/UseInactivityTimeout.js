import { useEffect } from "react";

const useInactivityTimeout = (logoutCallback, timeout) => {
  useEffect(() => {
    let timer = setTimeout(logoutCallback, timeout);

    const resetTimer = () => {
      clearTimeout(timer);
      timer = setTimeout(logoutCallback, timeout);
    };

    window.addEventListener("mousemove", resetTimer);  //Détecte lorsque l'utilisateur bouge la souris sur la page.
    window.addEventListener("keydown", resetTimer);    //Détectez lorsque l'utilisateur appuie sur une touche du clavier
    window.addEventListener("click", resetTimer);      //Si l'utilisateur clique quelque part
    window.addEventListener("touchstart", resetTimer); //Pour les appareils mobiles (détecter un toucher)
    window.addEventListener("scroll", resetTimer);     //Si l'utilisateur fait défiler la page

    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keydown", resetTimer);
      window.removeEventListener("click", resetTimer);
      window.removeEventListener("touchstart", resetTimer);
      window.removeEventListener("scroll", resetTimer);
    };
  }, [logoutCallback, timeout]);
};

export default useInactivityTimeout;
