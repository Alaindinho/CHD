import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../Style/PaymentInfos.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import ApiResponseToast from "./BackOffice/ApiResponseToast";
import ButtonLoader from "./BackOffice/ButtonLoader";
import { decryptData } from "./Decryptdata";
import useLocalStorage from "./Hook/UseLocalStorage";
import { useNavigate } from "react-router-dom";

export default function PaymentInfos({ CustomerProductChoose, closeModalPaymentinfos }) {
    const RefcloseModal = useRef(null);
    const [Inputs, setInputs] = useState({});
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [step, setStep] = useState(1);
    const [CustomerSessionID, setCustomerSessionID] = useState();
    const [disable, setDesabled] = useState(false);
    const [ShowNextForm, setShowNextForm] = useState(0);
    const [rightLeft, setRightLeft] = useState([]);
    const [newFatherSponsorID, setNewFatherSponsorID] = useState();//personne sur qui on a positionné
    const [positioning, setPositioning] = useState(false);
    const [ProductItem, setProductItem] = useState([]);
    const [cardProduct, setCardProduct] = useState([]);
    const [amount, setAmount] = useState();

    const customerSession = localStorage.getItem('customer');
    const [isCardProvider, setIsCardProvider] = useLocalStorage("isCardProvider", false);
    const navigate = useNavigate();



    React.useEffect(() => {
        if (Array.isArray(CustomerProductChoose)) {
            setProductItem(CustomerProductChoose);
        } else {
            setProductItem([CustomerProductChoose]);
        }

    }, []);

    React.useEffect(() => {
        if (customerSession) {
            const customerSession1 = JSON.parse(customerSession);
            const SessionCustomerID = customerSession1.CustomerID;
            setCustomerSessionID(SessionCustomerID);
        }
    }, []);


    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        setInputs(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);

    }


    //--------------fermer le modal--------------------
    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalPaymentinfos();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    const getFieldsForStep = () => {
        switch (step) {
            case 1:
                return ["reciverName", "reciverPhone", "reciverAdress", "SponsorID"];
            case 2:
                return ["Position"];
            default:
                return [];
        }
    };

    const handleNext = (e) => {
        e.preventDefault();
        const reciverName = Inputs['reciverName'];
        const reciverPhone = Inputs['reciverPhone'];
        const reciverAdress = Inputs['reciverAdress'];
        const FatherSponsorID = Inputs['SponsorID'];
        const Position = Inputs['Position'];
        const CustomerID = CustomerSessionID;
        const ProductID = CustomerProductChoose.ProductID;
        const Price = CustomerProductChoose.Price;
        const ProductName = CustomerProductChoose.ProductName;
        const Direction = 0; //IN achat


        if (isCardProvider === false) {
            const item = [
                { "ProductID": ProductID, "ProductName": ProductName, "Quantity": 1, "Price": Price }
            ];
            setCardProduct(item);
            setAmount(CustomerProductChoose.Price);

        } else {
            const produitsFiltres = CustomerProductChoose.map(p => ({
                ProductID: p.ProductID,
                ProductName: p.ProductName,
                Quantity: p.Quantity,
                Price: p.Price
            }));
            const Total = CustomerProductChoose.reduce((acc, Item) => acc + Item.Price * Item.Quantity, 0);

            setCardProduct(produitsFiltres);
            setAmount(Total);
        }


        if (step === 2) {
            // 1-API, 2-InsertTransaction, 3- InsertCommand, 4-insertPosition
            //Appel de l'API avant l'enregistrement de la commande et de la transaction
            //const PaiementID ='l\'ID de paiement retourner pas l\'API';
            //InsertTransaction(CustomerID, amount, PaiementID, Direction, setloading);

            //pour avoir le CustomerSponsorID on utilise le CustomerID de l'utilisateur connecté


            //Appel de l'API MY-CoolPay
            const PaiementID = '1111111111';//provisoir
            const MyCoolPayResponse = {
                "Status": "0"
            };//provisoir

            // Simulons que MyCoolPay a retourné un paiement OK
            if (MyCoolPayResponse.Status === '0') {
                // Stocke les données nécessaires en localStorage ou sessionStorage

                // if (positioning) {
                //     localStorage.setItem("NewFatherSponsorID", newFatherSponsorID);
                // }

                localStorage.setItem("reciverName", reciverName);
                localStorage.setItem("reciverPhone", reciverPhone);
                localStorage.setItem("reciverAdress", reciverAdress);
                localStorage.setItem("FatherSponsorID", FatherSponsorID);
                if (positioning) {
                    console.log("FatherSponsorID", newFatherSponsorID);
                    console.log("BeneficialSponsorIDBonus", FatherSponsorID);

                    localStorage.setItem("BeneficialSponsorIDBonus", FatherSponsorID);
                    localStorage.setItem("FatherSponsorID", newFatherSponsorID);
                }
                localStorage.setItem("Position", Position);
                localStorage.setItem("CustomerID1", CustomerID);
                localStorage.setItem("Direction", Direction);
                localStorage.setItem("PaiementID", PaiementID);
                localStorage.setItem("TransactionStatus", MyCoolPayResponse.Status);
                localStorage.setItem("Amount", amount);
                localStorage.setItem("CardProduct", JSON.stringify(cardProduct));

                // Redirige vers la page de traitement
                navigate("/ProcessingPage");
            }

        } else {
            setloading(true);
            // setTimeout(() => {
            // alert(data);

            axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/GetfatherExist`, FatherSponsorID, {
                withCredentials: true
            }).then(
                function (Response) {
                    console.log('positionnement', Response.data);

                    if (Response.data.Status === 0) {//ce numero de boutique n\'existe pas
                        console.log(Response.data.Message);
                        setMessage(Response.data.Message);
                        setMessageType("error");

                    } else if (Response.data.Status === 1) {//ce parent n\'a pas encore d\'enfant
                        console.log(Response.data.Message);

                        setMessage(Response.data.Message);
                        setMessageType("success");
                        setShowNextForm(1);
                        setStep(step + 1);

                    } else if (Response.data.Status === 2) {//ce parent a au moins un enfant

                        setMessage(Response.data.Message);
                        setMessageType("success");
                        setStep(step + 1);
                        setShowNextForm(2);
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);
                                setRightLeft(token);


                            } catch (e) {
                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {

                            console.error("Erreur lors du déchiffrement");
                        }


                    } else if (Response.data.Status === 4) { //Côté droit et gauche occupé: positionnement
                        setPositioning(true);

                        const positioningResponse = Response.data.Data;
                         console.log('check response', positioningResponse);




                         //check response {Status: 0, Data: 791140, Message: 'Aucun enfant trouvé, retour direct'}
                        const positioningData = positioningResponse.Data;
                        setNewFatherSponsorID(positioningData);
                        // setNewFatherSponsorID(positioningResponse.Data.FatherSponsorID);

                        // console.log('check response', positioningResponse.Data.FatherSponsorID);

                        if (positioningResponse.Status === 1) {
                            

                            setMessage(positioningResponse.Message);
                            setMessageType("success");
                            setStep(step + 1);
                            setShowNextForm(2);
                            setRightLeft(positioningData);
                            console.log('tokenkkkkkkk', positioningData);




                        } else if(positioningResponse.Status === 0) {
                            console.log(Response.data.Message);

                            setMessage(positioningResponse.Message);
                            setMessageType("success");
                            setShowNextForm(1);
                            setStep(step + 1);
                        }


                    } else {
                        setMessage(Response.data.Message);
                        setMessageType("error");
                    }
                }
            ).finally(() => {
                setloading(false);
            })
            // }, 3000);
        }



    };


    useEffect(() => {
        const currentFields = getFieldsForStep();
        const allFilled = currentFields.every(field => (Inputs[field] ?? "").trim() !== "");
        //console.log(allFilled);

        setDesabled(!allFilled);
    }, [Inputs, step]);

    useEffect(() => {
        if (!rightLeft?.LeftChildID && rightLeft?.RightChildID) {
            setInputs((prev) => ({ ...prev, Position: "left" }));
        } else if (!rightLeft?.RightChildID && rightLeft?.LeftChildID) {
            setInputs((prev) => ({ ...prev, Position: "right" }));
        }
    }, [rightLeft]);



    const handlePrev = (e) => {
        e.preventDefault();
        setStep(step - 1);
    };



    return (
        <div className="modal-overlayPaymentInfosForm">

            <div className="modal-contentPaymentInfosForm" ref={RefcloseModal}>
                <div onClick={closeModalPaymentinfos} className="closeModalPaymentInfos"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="productInfos">
                    {ProductItem.length > 0 &&
                        ProductItem.map((item, index) =>
                            <span key={index}>
                                <span className="productInfosName">{item.ProductName}</span>
                                <span className="productInfosPrice">${item.Price}</span>
                            </span>

                        )
                    }
                </div>
                <div className="form-Content">
                    <form >

                        {step === 1 &&
                            <>
                                <div className='formInput'>
                                    <fieldset style={{ border: IsInputFocus === 1 ? '2px solid #1CF0D7' : '' }}>
                                        <legend> <label htmlFor="reciverName">Destinataire*</label></legend>
                                        <input
                                            type="text"
                                            id="reciverName"
                                            onChange={(e) => handleChange(e)}
                                            placeholder="Nom du destinataire "
                                            onFocus={() => handleFocus(1)}
                                            onBlur={() => setIsInputFocus(0)}
                                            autocomplete="off"
                                            value={Inputs.reciverName || ""}
                                            name='reciverName'
                                            required
                                        />
                                    </fieldset>
                                </div>
                                <div className='formInput'>
                                    <fieldset style={{ border: IsInputFocus === 2 ? '2px solid #1CF0D7' : '' }}>
                                        <legend> <label htmlFor="phone">Téléphone*</label></legend>
                                        <input
                                            type="text"
                                            id="phone"
                                            onChange={(e) => handleChange(e)}
                                            placeholder="Téléphone"
                                            onFocus={() => handleFocus(2)}
                                            onBlur={() => setIsInputFocus(0)}
                                            autocomplete="off"
                                            value={Inputs.reciverPhone || ""}
                                            name='reciverPhone'
                                            required
                                        />
                                    </fieldset>
                                </div>
                                <div className='formInput'>
                                    <fieldset style={{ border: IsInputFocus === 3 ? '2px solid #1CF0D7' : '' }}>
                                        <legend> <label htmlFor="Adress">Adresse de livraison*</label></legend>
                                        <input
                                            type="text"
                                            id="Adress"
                                            onChange={(e) => handleChange(e)}
                                            placeholder="Adresse"
                                            onFocus={() => handleFocus(3)}
                                            onBlur={() => setIsInputFocus(0)}
                                            autocomplete="off"
                                            value={Inputs.reciverAdress || ""}
                                            name='reciverAdress'
                                            required
                                        />
                                    </fieldset>
                                </div>
                                <div className='formInput'>
                                    <fieldset style={{ border: IsInputFocus === 4 ? '2px solid #1CF0D7' : '' }}>
                                        <legend> <label htmlFor="matricule">N° de la boutique*</label></legend>
                                        <input
                                            type="text"
                                            id="matricule"
                                            onChange={(e) => handleChange(e)}
                                            placeholder="Numero de la boutique"
                                            onFocus={() => handleFocus(4)}
                                            onBlur={() => setIsInputFocus(0)}
                                            autocomplete="off"
                                            value={Inputs.SponsorID || ""}
                                            name='SponsorID'
                                            required
                                        />
                                    </fieldset>
                                </div>
                            </>
                        }
                        {step === 2 &&
                            <div className='formInput'>
                                <fieldset style={{ border: IsInputFocus === 5 ? '2px solid #1CF0D7' : '' }}>
                                    <legend> <label>Position*</label></legend>
                                    <span className='Position'
                                        onClick={() => handleFocus(5)}
                                        onBlur={() => setIsInputFocus(0)}
                                        tabIndex={-1}
                                    >
                                        {(!rightLeft?.LeftChildID || !rightLeft?.RightChildID) && (
                                            <>
                                                {!rightLeft?.LeftChildID && (
                                                    <label className='radio-align'>
                                                        <input
                                                            type="radio"
                                                            name="Position"
                                                            value="left"
                                                            id="Position-G"
                                                            onChange={(e) => handleChange(e)}
                                                            onFocus={() => handleFocus(5)}
                                                            required
                                                            className='radio-Position'
                                                            checked={Inputs.Position === "left"}
                                                        // checked={
                                                        //     rightLeft?.RightChildID && !rightLeft?.LeftChildID // coche seulement si right est occupé
                                                        //         ? true
                                                        //         : false
                                                        // }
                                                        />
                                                        <label htmlFor="Position-G">Gauche</label>
                                                    </label>
                                                )}

                                                {!rightLeft?.RightChildID && (
                                                    <label className='radio-align'>
                                                        <input
                                                            type="radio"
                                                            name="Position"
                                                            value="right"
                                                            id="Position-D"
                                                            onChange={(e) => handleChange(e)}
                                                            onFocus={() => handleFocus(5)}
                                                            required
                                                            className='radio-Position'
                                                            checked={Inputs.Position === "right"}
                                                        // checked={
                                                        //     rightLeft?.LeftChildID && !rightLeft?.RightChildID 
                                                        //         ? true
                                                        //         : false
                                                        // }
                                                        />
                                                        <label htmlFor="Position-D">Droite</label>
                                                    </label>
                                                )}
                                            </>
                                        )}

                                    </span>


                                </fieldset>
                            </div>
                        }



                        <div className='Btn_PaymentInfos_content'>
                            <button
                                disabled={step === 1 && true}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_PaymentInfos"
                                onClick={(e) => handlePrev(e)}
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        Précédent
                                    </span>
                                </div>
                            </button>


                            {/* <button disabled={step === 1 && true}
                                onClick={(e) => handlePrev(e)}
                            >
                                Précédent
                            </button> */}

                            {/* <button disabled={disable}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                onClick={(e) => handleNext(e)}
                            >
                                {!loading ? <span>Suivant</span> : <span>Chargement</span>}{loading && <ButtonLoader />}
                            </button> */}

                            <button
                                disabled={disable}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_PaymentInfos"
                                onClick={(e) => handleNext(e)}
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? <span>Suivant</span> : <span>Chargement</span>}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>

                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>

                    </form>
                </div>


            </div>
        </div>
    )
}