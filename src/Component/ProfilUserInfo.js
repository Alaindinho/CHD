import Footer from "./Footer";
import StepProgressHeader from "./StepProgress-Header";
import '../Style/ProfilUserInfo.css';
import React, { useRef, useState } from "react";
import UserProfileContentInfo from "./UserProfileContentInfo";

export default function ProfilUserInfo() {
    const customerSession = localStorage.getItem('customer');

    const [SessionCustomerID, setSessionCustomerID] = useState();
    const [IsSessionActive, setIsSessionActive] = useState(false);
    const IsProfilProviderRef = useRef(true);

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



    return (
        <div className="ProfilUserInfo">
            <div className="ProfilUser-Header">
                <StepProgressHeader IsSessionActive={IsSessionActive} SessionCustomerID={SessionCustomerID} IsProfilProviderRef={IsProfilProviderRef.current} />
            </div>
            <div className="ProfilUser-body">
                <UserProfileContentInfo />

            </div>
            <div className="ProfilUser-footer">
                <Footer />
            </div>
        </div>
    );
}