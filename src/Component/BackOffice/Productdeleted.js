import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/CategorieConfirmdeleted.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef } from "react";

export default function Productdeleted({setProducts, ProductToDelete, setrefreshProductList, closeModaldelete }) {
    const RefcloseModal = useRef(null);


    const handledelete = (ProductToDelete) => {
        axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/DeleteProduct/${ProductToDelete}`,{
            withCredentials: true
        }).then(
            function (response) {
                if (response.data.Status === 2) {
                    setrefreshProductList(prev => !prev);
                    closeModaldelete();
                    setProducts(prevProduct => prevProduct.filter(Product => Product.ProductID !== ProductToDelete));

                } else if (response.data.Status === 3) {
                    console.log("Erreur :", response.data.Message);

                } else if (response.data.Status === 4) {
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
                    <p>Voulez-vous Supprimer ce produit?</p>
                </div>
                <span className="btn_deleteContent">
                    <button className="btn_delete" id="btn_delete" onClick={() => handledelete(ProductToDelete)}>Confirmer</button>
                    <button className="btn_delete" id="btn_cancel" onClick={closeModaldelete}>Annuler</button>
                </span>


            </div>
        </div>
    )
}