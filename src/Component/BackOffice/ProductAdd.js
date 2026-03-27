import { Trash2, UploadCloud } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import "../../Style/BackOffice/ProductPublishForm.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import ApiResponseToast from "./ApiResponseToast";
import ButtonLoader from "./ButtonLoader";
import axios from "axios";
import { decryptData } from "../Decryptdata";

export default function ProductAdd({ setrefreshProductList, closeModalProductAdd }) {
    const [Inputs, setInputs] = useState([]);
    const [Categories, setCategories] = useState([]);
    const [SubCategories, setSubCategories] = useState([]);
    const RefcloseModal = useRef(null);
    const [IsInputFocus, setIsInputFocus] = useState(0);
    const [loading, setloading] = useState(false);
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("");
    const [selectedSubCategory, setSelectedSubCategory] = useState("");





    const handleFocus = (i) => {
        setIsInputFocus(i);
    }

    const handleChange = (e) => {
        const value = e.target.value;
        const name = e.target.name;

        if (name === 'Categorie') {
            setSelectedCategory(value);
            setSelectedSubCategory('');

        } else if (name === 'SubCategorie') {
            setSelectedSubCategory(value);
            setSelectedCategory('');

        }

        setInputs(Prev => ({ ...Prev, [name]: value }));
        setIsInputFocus(true);

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        // Cloner inputs pour ajouter la valeur manquante
        let formData = { ...Inputs };

        if (!formData.Categorie) {
            formData.Categorie = selectedCategory || null; // Ajoute la sous-catégorie si elle est désactivéeF
        }
        if (!formData.SubCategorie) {
            formData.SubCategorie = selectedSubCategory || null; 
        }

        setloading(true);
        setTimeout(() => {

            axios.post('http://localhost:80/CecilehorizonDigitAPI/config/ProductAdd', formData, {
                withCredentials: true
            }).then(
                function (Response) {

                    if (Response.data.Status === 0) {

                        setMessage(Response.data.Message);
                        setMessageType("error");

                    } else if (Response.data.Status === 1) {
                        setMessage(Response.data.Message);
                        setMessageType("success");
                        setrefreshProductList();
                        closeModalProductAdd();

                    } else {
                        setMessage(Response.data.Message);
                        setMessageType("error");
                    }
                }
            ).finally(() => {
                setloading(false);
            })
        }, 3000);

    }
    //-------SousCatégorie Datas--------------------------

    const GetSubCategorieProductform = () => {


        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getSubCategorieProductform', {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setSubCategories(token);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                }
            }).finally(() => {
                setloading(false);
            });
    }

    useEffect(() => {
        GetSubCategorieProductform();

    }, []);


    //-------Catégorie Datas qui n'on pas de sousCatégorie--------------------------

    const GetCategorieProduct = () => {


        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getCategorieProductform', {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setCategories(token);

                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                }
            }).finally(() => {
                setloading(false);
            });
    }

    useEffect(() => {
        GetCategorieProduct();

    }, []);


    //--------------fermer le modal--------------------
    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalProductAdd();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);



    return (

        <div className="modal-overlayProductAdd">

            <div className="modal-contentProductAdd" ref={RefcloseModal}>
                <div onClick={closeModalProductAdd} className="closeModalProductAdd"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="form-Content">
                    <form onSubmit={handleSubmit}>


                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 1 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="ProductName">Nom*</label></legend>
                                <input
                                    type="text"
                                    id="ProductName"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Nom du produit"
                                    onFocus={() => handleFocus(1)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name='ProductName'
                                    required
                                />
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 2 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Categorie">Catégorie*</label></legend>

                                <select
                                    value={selectedCategory}
                                    onChange={(e) => handleChange(e)}
                                    disabled={!!selectedSubCategory}
                                    onFocus={() => handleFocus(2)}
                                    onBlur={() => setIsInputFocus(0)}
                                    id="Categorie"
                                    name='Categorie'
                                    required
                                ><option value="">-- Choisissez une catégorie --</option>
                                    {Categories.length > 0 ? (

                                        Categories.map((Categorie, index) =>
                                            <option value={Categorie.CategorieID} key={index}>{Categorie.CategorieName}</option>
                                        )
                                    ) : <option value="">-- No data --</option>
                                    }

                                </select>
                            </fieldset>
                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 3 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="SubCategorie">Sous-Categorie*</label></legend>
                                <select
                                    value={selectedSubCategory}
                                    onChange={(e) => handleChange(e)}
                                    disabled={!!selectedCategory}
                                    onFocus={() => handleFocus(3)}
                                    onBlur={() => setIsInputFocus(0)}
                                    id="SubCategorie"
                                    name='SubCategorie'
                                    required
                                >
                                    <option value="">-- Choisissez une sous-catégorie --</option>
                                    {SubCategories.length > 0 ? (

                                        SubCategories.map((SubCategorie, index) =>
                                            <option value={SubCategorie.SubcategorieID} key={index}>{SubCategorie.SubcategorieName}</option>
                                        )
                                    ) : <option value="">-- No data --</option>
                                    }

                                </select>
                            </fieldset>
                        </div>

                        <div className='formInput'>
                            <fieldset id="textarea" style={{ border: IsInputFocus === 4 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Description">Description*</label></legend>
                                <textarea
                                    id="Description"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Description"
                                    onFocus={() => handleFocus(4)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="Description"
                                    required
                                ></textarea>
                            </fieldset>

                        </div>

                        <div className='formInput'>
                            <fieldset id="textarea" style={{ border: IsInputFocus === 5 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Designation">Designation*</label></legend>
                                <textarea
                                    id="Designation"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Designation"
                                    onFocus={() => handleFocus(5)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="Designation"
                                    required
                                ></textarea>
                            </fieldset>

                        </div>

                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 6 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Stock">Stock*</label></legend>
                                <input
                                    type="number"
                                    id="Stock"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Stock"
                                    onFocus={() => handleFocus(6)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="Stock"
                                    required
                                />
                            </fieldset>

                        </div>
                        <div className='formInput'>
                            <fieldset style={{ border: IsInputFocus === 7 ? '2px solid #1CF0D7' : '' }}>
                                <legend> <label htmlFor="Price">Prix d'approvisionnement*</label></legend>
                                <input
                                    type="number"
                                    id="Price"
                                    onChange={(e) => handleChange(e)}
                                    placeholder="Prix d'approvisionnement"
                                    onFocus={() => handleFocus(7)}
                                    onBlur={() => setIsInputFocus(0)}
                                    autocomplete="off"
                                    name="SupplyPrice"
                                    required
                                />
                            </fieldset>

                        </div>


                        <div className='ProductAdd_Content'>
                            <button
                                disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                className="Btn_ProductAdd"
                            >
                                <div className="btn-content">
                                    <span className="btn-text">
                                        {!loading ? <span>Ajouter</span> : <span>Chargement</span>}
                                    </span>
                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                </div>
                            </button>

                            {/* <button disabled={loading}
                                style={{ cursor: loading ? "not-allowed" : "pointer" }}>{!loading ? <span>Ajouter</span> : <span>Chargement</span>}{loading && <ButtonLoader />}
                            </button> */}
                            {message && <ApiResponseToast message={message} type={messageType} onClose={() => setMessage(null)} />}

                        </div>


                    </form>

                </div>

            </div>
        </div>
    )
}