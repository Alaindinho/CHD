import { useState, useEffect } from "react";

function useSession() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionCustomerID, setSessionCustomerID] = useState(null);

  useEffect(() => {
    // const customerSession = localStorage.getItem("customerSession"); // ou sessionStorage
    const customerSession = localStorage.getItem('customer');
    console.log('customerSession1', customerSession);
    
    if (customerSession) {
      try {
        const customerSessionObj = JSON.parse(customerSession);
        setIsSessionActive(true);
        setSessionCustomerID(customerSessionObj.CustomerID);
      } catch (error) {
        console.error("Erreur parsing session :", error);
        setIsSessionActive(false);
      }
    } else {
      setIsSessionActive(false);
    }
  }, []);

  return { isSessionActive, sessionCustomerID };
}

export default useSession;
