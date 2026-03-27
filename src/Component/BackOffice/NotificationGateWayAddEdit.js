import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/OrderValided.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ApiResponseToast from "./ApiResponseToast";

export default function NotificationGateWayAddEdit({ gateWayToUpdate, setrefreshGateWay, closeModalNotificationGateway }) {
    const RefcloseModal = useRef(null);
    const [Input, setInput] = useState({ "GateWayName": ""});
    const [isChecked, setIsChecked] = useState(false);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [loading, setloading] = useState(false);


    useEffect(() => {
        if (gateWayToUpdate) {
            setInput({
                GateWayName: gateWayToUpdate.Name || ""
            });
        }
        if (gateWayToUpdate?.IsActive === 1) {
            setIsChecked(true);
        }
    }, [gateWayToUpdate]);


    const handleChange = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setInput(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);

        if (name === "Status") {
            const value = event.target.checked;
            setInput(Prev => ({ ...Prev, [name]: value }));
            setIsChecked(value);  // Met à jour l'état visuel du checkbox
        }

    }


    const handleSubmit = (e) => {
        e.preventDefault();
        
        setloading(true);
        {
            gateWayToUpdate ?
                axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/NotificationGateWayEdit/${gateWayToUpdate.ID}`, Input, {
                    withCredentials: true
                }).then(
                    function (Response) {

                        if (Response.data.Status === 0) {

                            setMessage(Response.data.Message);
                            setMessageType("success");
                            setrefreshGateWay();
                            closeModalNotificationGateway();
                        } else if (Response.data.Status === 1) {
                            setMessage(Response.data.Message);
                            setMessageType("error");

                        } else {
                            setMessage(Response.data.Message);
                            setMessageType("error");
                        }
                    }
                ).finally(() => {
                    setloading(false);
                })
                :
                axios.post('http://localhost:80/CecilehorizonDigitAPI/config/NotificationGateWayAdd', Input, {
                    withCredentials: true
                }).then(
                    function (Response) {

                        if (Response.data.Status === 0) {
                            setMessage(Response.data.Message);
                            setMessageType("error");

                        } else if (Response.data.Status === 1) {
                            setMessage(Response.data.Message);
                            setMessageType("success");
                            setrefreshGateWay();
                            closeModalNotificationGateway();

                        } else {
                            setMessage(Response.data.Message);
                            setMessageType("error");
                        }
                    }
                ).finally(() => {
                    setloading(false);
                })
        }
    }


    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalNotificationGateway();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);



    useEffect(() => {

        if (gateWayToUpdate?.IsActive === '1') {
            setIsChecked(true);
        }
    }, [gateWayToUpdate]);


    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    return (
        <div className="modal-overlaydelete">

            <div className="modal-contentdelete" ref={RefcloseModal}>
                <div onClick={closeModalNotificationGateway} className="closeModaldelete"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <form onSubmit={handleSubmit}>
                    <div className='formInput'>
                        <fieldset style={{ border: IsInputFocus === 1 ? '2px solid #1CF0D7' : '' }}>
                            <legend> <label htmlFor="GateWayName">Nom du GateWay*</label></legend>
                            <input
                                type="text"
                                id="GateWayName"
                                onChange={(e) => handleChange(e)}
                                placeholder="Nom du produit"
                                onFocus={() => handleFocus(1)}
                                onBlur={() => setIsInputFocus(0)}
                                autocomplete="off"
                                name='GateWayName'
                                value={Input.GateWayName || ""}
                                required
                            />
                        </fieldset>
                    </div>
                    <div className="input-content">

                        <label htmlFor="checkbox">Statut</label>
                        <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(event) => handleChange(event)}
                            name="Status"
                            id="checkbox"
                        // required
                        />

                    </div>
                    <span className="btn_deleteContent">
                        <button className="btn_delete" id="btn_save" >Enregistrer</button>
                        <button className="btn_delete" id="btn_cancel" onClick={closeModalNotificationGateway}>Annuler</button>
                    </span>
                </form>
                {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}
            </div>
        </div>
    )
}