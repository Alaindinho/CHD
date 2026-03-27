import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/CategorieAdd.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import ButtonLoader from "./ButtonLoader";
import ApiResponseToast from "./ApiResponseToast";

export default function CategorieAdd({ CategorieToUpdate, setrefreshCategorieList, closeModalcategorieAdd }) {
    const RefcloseModal = useRef(null);
    const [Inputs, setInputs] = useState({ "CategorieName": "", "CategorieDescription": "" });
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);



    useEffect(() => {
        if (CategorieToUpdate) {
            setInputs({
                CategorieName: CategorieToUpdate.CategorieName || "",
                CategorieDescription: CategorieToUpdate.Description || "",
            });
        }
    }, [CategorieToUpdate]);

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
                CategorieToUpdate !== '' ?
                    axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/CategorieUpdate/${CategorieToUpdate.CategorieID}`, Inputs, {
                        withCredentials: true
                    }).then(
                        function (Response) {

                            if (Response.data.Status === 0) {

                                setMessage(Response.data.Message);
                                setMessageType("success");
                                setrefreshCategorieList();
                                closeModalcategorieAdd();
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
                    axios.post('http://localhost:80/CecilehorizonDigitAPI/config/CategorieAdd', Inputs, {
                        withCredentials: true
                    }).then(
                        function (Response) {

                            if (Response.data.Status === 0) {
                                setMessage(Response.data.Message);
                                setMessageType("error");

                            } else if (Response.data.Status === 1) {
                                setMessage(Response.data.Message);
                                setMessageType("success");
                                setrefreshCategorieList();
                                closeModalcategorieAdd();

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
            closeModalcategorieAdd();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlayCategorieForm">

            <div className="modal-contentCategorieForm" ref={RefcloseModal}>
                <div onClick={closeModalcategorieAdd} className="closeModalcategorieAdd"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="form-Content">
                    <form onSubmit={handleSubmit}>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="CategorieName">Nom*</label></legend>
                                <input
                                    type="text"
                                    id="CategorieName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Nom de la catégorie"
                                    onFocus={() => handleFocus(1)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='CategorieName'
                                    value={Inputs.CategorieName || ""}
                                    required
                                />
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset id="textarea" style={{ border: IsInputFocus === 2 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="CategorieDescription">Description*</label></legend>
                                <textarea
                                    id="CategorieDescription"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Description"
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="CategorieDescription"
                                    value={Inputs.CategorieDescription || ""}
                                    required
                                ></textarea>
                            </fieldset>

                        </div>

                        <div className='CategorieAdd-Content'>
                            <button
                                disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_add"
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? <span>{CategorieToUpdate === '' ? 'Ajouter' : 'Modifier'}</span> : <span>Chargement</span>}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>

                            {/* <button disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}>{!loading ? <span>{CategorieToUpdate === '' ? 'Ajouter' : 'Modifier'}</span> : <span>Chargement</span>}{loading && <ButtonLoader />}</button> */}
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>

                    </form>
                </div>


            </div>
        </div>
    )
}