import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/ProfilConfirmdeleted.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef } from "react";

export default function ProfilConfirmdeleted({ setProfil, ProfilToDelete, setrefreshProfils, closeModaldelete }) {
    const RefcloseModal = useRef(null);


    const handledelete = (ProfilToDelete) => {
        axios.post('http://localhost:80/CecilehorizonDigitAPI/config/DeleteProfil', ProfilToDelete,{
            withCredentials: true
        }).then(
            function (response) {
                if (response.data.Status === 0) {
                    setrefreshProfils(prev => !prev);
                    closeModaldelete();
                    setProfil(prevProfils => prevProfils.filter(profil => profil.ProfilID !== ProfilToDelete));
                    console.log(response.data.Message);

                } else if (response.data.Status === 1) {
                    console.log("Erreur :", response.data.Message);

                } else if (response.data.Status === 2) {
                    console.log("Erreur :", response.data.Message);

                }
            }
        )
    }


    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModaldelete();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return()=>{
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlaydelete">

            <div className="modal-contentdelete" ref={RefcloseModal}>
                <div onClick={closeModaldelete} className="closeModaldelete"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="messageContent">
                    <p>Voulez-vous Supprimer ce Profil?</p>
                </div>
                <span className="btn_deleteContent">
                    <button className="btn_delete" id="btn_delete" onClick={() => handledelete(ProfilToDelete)}>Confirmer</button>
                    <button className="btn_delete" id="btn_cancel" onClick={closeModaldelete}>Annuler</button>
                </span>


            </div>
        </div>
    )
}