import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../Style/PaymentInfos.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import ApiResponseToast from "./BackOffice/ApiResponseToast";
import ButtonLoader from "./BackOffice/ButtonLoader";
import { decryptData } from "./Decryptdata";
import { Command } from "./Command";

export default function BascketValidedForm({ closeModalPaymentinfos }) {
    const RefcloseModal = useRef(null);
    const [Inputs, setInputs] = useState({});
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [CustomerSessionID, setCustomerSessionID] = useState();
    const [disable, setDesabled] = useState(false);
    const InsertCommand = Command();
  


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


    const handleNext = (e) => {
        e.preventDefault();
        const reciverName = Inputs['reciverName'];
        const reciverPhone = Inputs['reciverPhone'];
        const reciverAdress = Inputs['reciverAdress'];
        const CustomerID = CustomerSessionID;
        const ProductID = CustomerProductChoose.ProductID;
        const Price = CustomerProductChoose.Price;
        const Product = [
            { "ProductID": ProductID, "Quantity": 1, "Price": Price }
        ];


        const Amount = CustomerProductChoose.Price;
        InsertCommand(CustomerID, Amount, Product, reciverAdress, reciverPhone, reciverName, setloading).then((data) => {

            if (data.Status === 0) {
                //Appel de l'API MY-CoolPay
                console.log("Commande réussie :", data.Message);

            } else {
                console.log("Échec de la commande :", data.Message);
            }
        });

    };


    useEffect(() => {
        const currentFields = getFieldsForStep();
        const allFilled = currentFields.every(field => (Inputs[field] ?? "").trim() !== "");
        console.log(allFilled);

        setDesabled(!allFilled);
    }, [Inputs]);



    return (
        <div className="modal-overlayPaymentInfosForm">

            <div className="modal-contentPaymentInfosForm" ref={RefcloseModal}>
                <div onClick={closeModalPaymentinfos} className="closeModalPaymentInfos"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>

                <div className="form-Content">
                    <form >


                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '4px solid #1CF0D7' : '' }}>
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
                            <fieldset style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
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
                            <fieldset style={{ border: IsInputFocus === 3 ? '4px solid #1CF0D7' : '' }}>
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
                            <fieldset style={{ border: IsInputFocus === 4 ? '4px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="matricule">N° de la boutique*</label></legend>
                                <input
                                    type="text"
                                    id="matricule"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Numero de la boutique"
                                    onFocus={() => handleFocus(4)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    value={Inputs.matriculeCode || ""}
                                    name='matriculeCode'
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='Btn_PaymentInfos'>
                            <button disabled={disable}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                onClick={(e) => handleNext(e)}
                            >
                                {!loading ? <span>Valider</span> : <span>Chargement</span>}{loading && <ButtonLoader />}
                            </button>
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>

                    </form>
                </div>


            </div>
        </div>
    )
}