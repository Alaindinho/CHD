import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/CategorieConfirmdeleted.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef } from "react";

export default function SubCategoriedeleted({setSubCategories, SubCategorieToDelete, setrefreshSubCategorie, closeModaldelete }) {
    const RefcloseModal = useRef(null);


    const handledelete = (SubCategorieToDelete) => {
        axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/DeleteSubCategorie/${SubCategorieToDelete}`,{
            withCredentials: true
        }).then(
            function (response) {
                if (response.data.Status === 0) {
                    setrefreshSubCategorie(prev => !prev);
                    closeModaldelete();
                    setSubCategories(prevSubCategories => prevSubCategories.filter(subCategorie => subCategorie.CategorieID !== SubCategorieToDelete));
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
                    <p>Voulez-vous Supprimer cette Sous-Categorie?</p>
                </div>
                <span className="btn_deleteContent">
                    <button className="btn_delete" id="btn_delete" onClick={() => handledelete(SubCategorieToDelete)}>Confirmer</button>
                    <button className="btn_delete" id="btn_cancel" onClick={closeModaldelete}>Annuler</button>
                </span>


            </div>
        </div>
    )
}