import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../Style/BackOffice/CategorieConfirmdeleted.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import useLocalStorage from "./Hook/UseLocalStorage";

export default function OpenYourStore({ TotalCard, closeModalOpenYourStore }) {
    const RefcloseModal = useRef(null);
    const navigate = useNavigate();
    const [isCardProvider, setIsCardProvider] = useLocalStorage("isCardProvider", false);

    const handleYes = () => {

        setIsCardProvider(true);

        navigate("/StepProgress");
    }
    // const handleNo= () => {

    // }


    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalOpenYourStore();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlaydelete">

            <div className="modal-contentdelete" ref={RefcloseModal}>
                <div onClick={closeModalOpenYourStore} className="closeModaldelete"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="messageContent">
                    <p>Cet achat d'une somme de <span>${TotalCard}</span> peut vous permettre d'ouvrir une boutique en ligne</p>
                    <p>Voulez-vous creer votre boutique en ligne ?</p>
                </div>
                <span className="btn_deleteContent">
                    <button className="btn_delete" id="btn_cancel" onClick={handleYes}>Oui</button>
                    {/* <button className="btn_delete" id="btn_cancel" >Non</button> */}
                </span>


            </div>
        </div>
    )
}