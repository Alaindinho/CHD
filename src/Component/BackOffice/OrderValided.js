import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/OrderValided.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";

export default function OrderValided({ setOrder, OrderTocheck, setrefreshOrderTocheck, closeModalOrderTocheck }) {
    const RefcloseModal = useRef(null);
    const [Input, setInput] = useState([]);
    const [isChecked, setIsChecked] = useState(false);


    const handleOrderValided = (e) => {
         e.preventDefault();
        axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/OrderValided/${OrderTocheck.CommandeID}`, Input, {
            withCredentials: true
        }).then(
            function (response) {
                if (response.data.Status === 0) {
                    setrefreshOrderTocheck(prev => !prev);
                    closeModalOrderTocheck();
                    //setOrder(prevOrders => prevOrders.filter(order => order.CommandeID !== OrderTocheck));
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
            closeModalOrderTocheck();
        }
    }
    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.checked;
        setInput(Prev => ({ ...Prev, [name]: value }));
        setIsChecked(value); // Met à jour l'état visuel du checkbox

    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);



    useEffect(() => {
        // "Si OrderTocheck existe (n’est pas null ou undefined), alors accède à OrderTocheck.Status.
        // Sinon, retourne undefined sans provoquer d’erreur."

        if (OrderTocheck?.Status === 'livree') {
            setIsChecked(true);
        }
    }, [OrderTocheck]);


    return (
        <div className="modal-overlaydelete">

            <div className="modal-contentdelete" ref={RefcloseModal}>
                <div onClick={closeModalOrderTocheck} className="closeModaldelete"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <form onSubmit={handleOrderValided}>
                    <div className="input-content">

                        <label htmlFor="checkbox">Validé</label>
                        <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(event) => handleChange(event)}
                            name="Valide"
                            id="checkbox"
                            // required
                        />

                    </div>
                    <span className="btn_deleteContent">
                        <button className="btn_delete" id="btn_delete" >Confirmer</button>
                        <button className="btn_delete" id="btn_cancel" onClick={closeModalOrderTocheck}>Annuler</button>
                    </span>
                </form>

            </div>
        </div>
    )
}