import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/CategorieAdd.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ButtonLoader from "./ButtonLoader";
import ApiResponseToast from "./ApiResponseToast";

export default function SousCategorieAdd({ CategorieID, SousCategorieToUpdate, setrefreshSousCategorie, closeModalSouscategorieAdd }) {
    const RefcloseModal = useRef(null);
    const [Inputs, setInputs] = useState({"SubcategorieName":"","Description": ""});
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);



    useEffect(() => {
        if (SousCategorieToUpdate) {
            setInputs({
                SubcategorieName:  SousCategorieToUpdate.SubcategorieName || "",//SubcategorieName
                Description:       SousCategorieToUpdate.Description || "",
            });
        }
    }, [SousCategorieToUpdate]);

    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        setInputs(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);
  
    }

    const handleSubmit = (event) => {
        event.preventDefault();

        setloading(true);
        setTimeout(() => {
            {
                SousCategorieToUpdate !== '' ?
                    axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/SousCategorieUpdate/${SousCategorieToUpdate.SubcategorieID}`, Inputs, {
                        withCredentials: true
                    }).then(
                        function (Response) {

                            if (Response.data.Status === 0) {

                                setMessage(Response.data.Message);
                                setMessageType("success");
                                setrefreshSousCategorie();
                                closeModalSouscategorieAdd();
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
                    axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/SousCategorieAdd/${CategorieID}`, Inputs, {
                        withCredentials: true
                    }).then(
                        function (Response) {

                            if (Response.data.Status === 0) {
                                setMessage(Response.data.Message);
                                setMessageType("error");

                            } else if (Response.data.Status === 1) {
                                setMessage(Response.data.Message);
                                setMessageType("success");
                                setrefreshSousCategorie();
                                closeModalSouscategorieAdd();

                            } else {
                                setMessage(Response.data.Message);
                                setMessageType("error");
                            }
                        }
                    ).finally(() => {
                        setloading(false);
                    })
            }

        }, 3000);

    }

    //--------------fermer le modal--------------------
    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalSouscategorieAdd();
        }
    }

    useEffect(() => {
        // setCategorieName(SousCategorieToUpdate.CategorieName);
        // setDescription(SousCategorieToUpdate.Description);
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlayCategorieForm">

            <div className="modal-contentCategorieForm" ref={RefcloseModal}>
                <div onClick={closeModalSouscategorieAdd} className="closeModalcategorieAdd"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>

                <form onSubmit={handleSubmit}>

                    <div className='formInput'>
                        <fieldset style={{ border: IsInputFocus === 1 ? '4px solid #1CF0D7' : '' }}>
                            <legend> <label htmlFor="SubcategorieName">Nom*</label></legend>
                            <input
                                type="text"
                                id="SubcategorieName"
                                onChange={(e) => handleChange(e)}
                                placeholder="Nom de la sous-catégorie"
                                onFocus={() => handleFocus(1)}
                                onBlur={() => setIsInputFocus(0)}
                                autocomplete="off"
                                name='SubcategorieName'
                                value={Inputs.SubcategorieName||""}
                                required
                            />
                        </fieldset>
                    </div>

                    <div className='formInput'>
                        <fieldset id="textarea" style={{ border: IsInputFocus === 2 ? '4px solid #1CF0D7' : '' }}>
                            <legend> <label htmlFor="Description">Description*</label></legend>
                            <textarea
                                id="Description"
                                onChange={(e) => handleChange(e)}
                                placeholder="Description"
                                onFocus={() => handleFocus(2)}
                                onBlur={() => setIsInputFocus(0)}
                                autocomplete="off"
                                name="Description"
                                value={Inputs.Description||""}
                                required
                            ></textarea>
                        </fieldset>

                    </div>

                    <div className='Btn_CategorieAdd'>
                        <button disabled={loading}
                            style={{ cursor: loading ? "not-allowed" : "pointer" }}>{!loading ? <span>{SousCategorieToUpdate === '' ? 'Ajouter' : 'Modifier'}</span> : <span>Chargement</span>}{loading && <ButtonLoader />}</button>
                        {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                    </div>

                </form>

            </div>
        </div>
    )
}