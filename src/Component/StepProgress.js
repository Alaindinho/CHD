import React, { useEffect, useState } from 'react';
import '../Style/StepProgress.css';
import StepProgressHeader from './StepProgress-Header';
import Register from './BackOffice/Register';
import CompleteRegister from './BackOffice/CompleteRegister';
import ValidationStore from './ValidationStore';
import useLocalStorage from './Hook/UseLocalStorage';

export default function StepProgress({ setProductDetail, setHideHeader2, setRegister, register }) {

    const customerSession = localStorage.getItem('customer');

    const [SessionCustomerID, setSessionCustomerID] = useState();
    const [IsSessionActive, setIsSessionActive] = useState(false);
    const [UserName, setUserName] = useState();
    const [Email, setEmail] = useState();
    const [level, setLevel] = useState(0);
    const [CustomerPhoneNumber, setCustomerPhoneNumber] = useState();
    const [isCardProvider, setIsCardProvider] = useLocalStorage("isCardProvider", false);

    useEffect(() => {
        setRegister(true);
        console.log("✅ Produits isCardProvider :", isCardProvider);

    }, []);


    React.useEffect(() => {
        if (customerSession) {
            setIsSessionActive(true);
            const customerSession1 = JSON.parse(customerSession);

            const SessionCustomerID = customerSession1.CustomerID;
            const SessionCustomerName = customerSession1.CustomerName;
            const SessionPhoneNumber = customerSession1.CustomerPhoneNumber;
            const SessionEmail = customerSession1.Email;
            const SessionLevel = customerSession1.Level;

            setLevel(SessionLevel);
            setUserName(SessionCustomerName);
            setEmail(SessionEmail);
            setCustomerPhoneNumber(SessionPhoneNumber);
            setSessionCustomerID(SessionCustomerID);

            // getBackOfficeAccess(SessionCustomerID);
        } else {
            setIsSessionActive(false);
            setUserName();
        }
    }, []);

    const handleRegisterSuccess = () => {
        const customerSession = localStorage.getItem('customer');
        if (customerSession) {
            const parsed = JSON.parse(customerSession);
            const SessionLevel = parsed.Level;
            setIsSessionActive(true); // ⬅️ Ceci provoque un re-render automatique
            setSessionCustomerID(parsed.CustomerID);
            setUserName(parsed.CustomerName);
            setLevel(SessionLevel);

        }
    };



    // console.log("RENDER PARENT - IsSessionActive", IsSessionActive);

    return (
        <div className='StepProgress'>
            <div className='StepProgress-header'>
                <StepProgressHeader IsSessionActive={IsSessionActive} SessionCustomerID={SessionCustomerID} />
            </div>
            <div class="stepper-container">

                <h1>Création de votre boutique<br />Cecile Horizon</h1>
                {/* 
                * completed = verte
                * active    = jaune
                * upcoming  = vide 
                */}

                <div class="stepper">
                    <div class={`step ${(IsSessionActive) && (level >= 1) ? "completed" : "active"}`}>
                        <div class="circle">{(IsSessionActive) && (level >= 1) ? <span>✓</span> : <span>1</span>}</div>
                        <div class="step-title">Création de<br />compte</div>
                        <div class="step-line"></div>
                    </div>
                    {/* <div className="hr"></div> */}
                    <div class={`step ${(IsSessionActive) && (level >= 1)
                        ? (level >= 2 ? "completed" : "active")
                        : "upcoming"
                        }`}>

                        <div class="circle">
                            {IsSessionActive
                                ? ((IsSessionActive) && (level >= 2) ? <span>✓</span> : <span>2</span>)
                                : <span>2</span>
                            }
                        </div>
                        <div class="step-title">Achat d’un produit<br />(min 46$)</div>
                        <div class="step-line"></div>
                    </div>
                    {/* <div className="hr"></div> */}
                    <div class={`step ${(IsSessionActive) && (level >= 2)
                        ? (level === 3 ? "completed" : "active")
                        : "upcoming"
                        }`}>

                        <div class="circle">
                            {IsSessionActive
                                ? ((IsSessionActive) && (level >= 3) ? <span>✓</span> : <span>3</span>)
                                : <span>3</span>
                            }
                        </div>
                        <div class="step-title">Validation de<br />la boutique</div>
                    </div>
                </div>
                {/* 
                <div class="buttons">
                    <button class="btn btn-next" onclick="alert('Étape suivante')">Passer à l’étape suivante</button>
                </div> */}
            </div>
            <div className='visual-content'>
                {!IsSessionActive ?
                    <Register register={register} onRegisterSuccess={handleRegisterSuccess} /> :
                    (IsSessionActive && level < 1 ?
                        <CompleteRegister UserName={UserName} register={register} onRegisterSuccess={handleRegisterSuccess} CustomerPhoneNumber={CustomerPhoneNumber} Email={Email} /> :
                        (level === 1 ?
                            <ValidationStore setProductDetail={setProductDetail} setHideHeader2={setHideHeader2} /> :
                            (level === 3 && <span>deja une boutique</span>)
                        )
                    )
                }
                {/* {level === 3 && <Register />} */}
            </div>
        </div>


    )
}