import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/CategorieManager.css";
import { faPencil, faSearch, faTimes, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import axios from "axios";
import { Link } from "react-router-dom";
import ButtonLoader1 from "./ButtonLoader1";
import { CirclePlus, EllipsisVertical, FolderTree } from "lucide-react";
import CategorieAdd from "./CategorieAdd";
import CategorieConfirmdeleted from "./CategorieConfirmdeleted";
import SousCategorieManager from "./SousCategorieManager";

export default function CategorieManager({ closeModalcategorie }) {
    const RefcloseModal = useRef(null);
    const [Categories, setCategories] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [query, setquery] = useState();
    const [subcategorieCount, setsubcategorieCount] = useState(0);
    const [loading, setloading] = useState(false);
    const [ShowCategorieAdd, setShowCategorieAdd] = useState(false);
    const [refreshCategorie, setrefreshCategorie] = useState(false);
    const [ShowCategorieDeleteconfirm, setShowCategorieDeleteconfirm] = useState(false);
    const [ShowSousCategorie, setShowSousCategorie] = useState(false);
    const [SousCategorieofCategorie, setSousCategorieofCategorie] = useState(false);
    const [CategorieToDelete, setCategorieToDelete] = useState();
    const [CategorieToUpdate, setCategorieToUpdate] = useState();
    const [SeclecedCategorieID, setSeclecedCategorieID] = useState(null);
    const [IsProductContent, setIsProductContent] = useState([]);
    const categorieMenuRef = useRef(null);

    //-------input search
    const handlefocus = () => {
        setIsInputFocus(true);
    }
    const handleblur = () => {
        setIsInputFocus(false);
    }
    const handleChange = (event) => {
        const value = event.target.value;
        setquery(value);

        if (value.length > 0) {
            handlefindCategorie(value);
        } else {
            GetCategorieData();
        }

    }

    //-------verify if Categorie content product --------------------------

    const findProductofCategorie = (CategorieID) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findProductofCategorie/${CategorieID}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setIsProductContent(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    setIsProductContent([]);
                } else {
                    console.error(Response.data);
                }
            });
    }

    //-------Catégorie Datas--------------------------

    const GetCategorieData = () => {

        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getCategorieData', {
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
        GetCategorieData();

    }, [refreshCategorie]);


    //-------SousCatégorie Datas--------------------------

    const GetSubCategorieData = (CategorieID) => {


        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getSubCategorieData/${CategorieID}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            console.log('token', token);

                            setsubcategorieCount(token.length);
                            // setquery([]);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {

                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    setsubcategorieCount(0);
                    console.log("No Data :", Response.data);
                }
            }).finally(() => {
                setloading(false);
            });
    }

    //-------chercher le nom des catégories dans la bd

    const handlefindCategorie = (query) => {


        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getCategorieSearch/${query}`, {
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
                    setCategories([]);
                }
            });
    }
    const handlefind = (query) => {

        setloading(true);
        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getCategorieSearch/${query}`, {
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
                        setCategories([]);
                    }
                }).finally(() => {
                    setloading(false);
                });

        }, 3000);
    }

    const handleSubmitsearch = (e) => {
        e.preventDefault();
        if (query.trim() !== "") {
            handlefind(query);
        }
    };


    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalcategorie();
        }
    }
    const handleMenuclickOutside = (event) => {
        if (categorieMenuRef.current && !categorieMenuRef.current.contains(event.target) && !event.target.closest(".btn_option") && !event.target.closest("li")) {
            setSeclecedCategorieID(null);
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);
        document.addEventListener('mousedown', handleMenuclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
            document.removeEventListener('mousedown', handleMenuclickOutside);
        };
    }, []);

    const OpenCategoriemenu = (CategorieID) => {
        findProductofCategorie(CategorieID);
        GetSubCategorieData(CategorieID);
        setSeclecedCategorieID(SeclecedCategorieID === CategorieID ? null : CategorieID);
        console.log('IsProductContent', IsProductContent);

    }

    const handleDeleteCategories = (CategorieID) => {
        setShowCategorieDeleteconfirm(true);
        setCategorieToDelete(CategorieID);
    }

    const handleSousCategories = (Categorie) => {

        setSousCategorieofCategorie(Categorie);
        setShowSousCategorie(true);
    }

    const handleUpdateCategories = (Categorie) => {
        setCategorieToUpdate(Categorie);
        setShowCategorieAdd(true);

    }
    const handleCategorieAdd = () => {
        setCategorieToUpdate('');
        setShowCategorieAdd(true);

    }




    return (
        <div className="modal-overlaycategorie">

            <div className="modal-contentcategorie" ref={RefcloseModal}>
                <div onClick={closeModalcategorie} className="closeModalcategorie"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="CategorieManagerContent">

                    <div className="Categorie_Btn_content">
                        <div className='input-search-contentCategorie' >
                            <form onSubmit={handleSubmitsearch}>
                                <div className="input-searchCategorie" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                                    <input
                                        type="search"
                                        name="search"
                                        value={query}
                                        placeholder="Entrer le nom de la catégorie"
                                        onChange={handleChange}
                                        onFocus={handlefocus}
                                        onBlur={handleblur}
                                        autoComplete="off"
                                        required
                                    />
                                    <button>
                                        {!loading ? <FontAwesomeIcon icon={faSearch} /> : <ButtonLoader1 />}
                                    </button>
                                </div>
                            </form>
                        </div>
                        <Link> <span className="Btn-AddCategorie" onClick={handleCategorieAdd}> <CirclePlus /><span>Ajouter une catégorie</span></span></Link>
                    </div>

                    <div className="categorieList">
                        <h1>Catégories</h1>
                        <div className="categorieListContent">
                            <table>
                                <thead>
                                    <tr> {/* Utilisation correcte de <tr> */}
                                        <th>N°</th>
                                        <th>Nom de la catégorie</th>
                                        <th>Description</th>
                                        <th>Option</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Categories.length > 0 ? (
                                        Categories.map((categorie, index) =>
                                            <tr key={index}>
                                                <td id="index">{index}</td>
                                                <td id="name">{categorie.CategorieName}</td>
                                                <td id="description">{categorie.Description}</td>
                                                <td id="option" className="option">
                                                    <span className="btn_option" onClick={() => OpenCategoriemenu(categorie.CategorieID)}>
                                                        <EllipsisVertical className="menu" />
                                                    </span>
                                                    <span className="Categoriemenu" onClick={() => OpenCategoriemenu(categorie.CategorieID)} ref={categorieMenuRef}>

                                                        {(SeclecedCategorieID === categorie.CategorieID) && (
                                                            <ul className="categoriemenulist"  >
                                                                {IsProductContent.length <= 0 && <li className="updateIcon" onClick={() => handleSousCategories(categorie)}><span><FolderTree /></span><span>Sous-Catégories({subcategorieCount})</span></li>}
                                                                <li className="updateIcon" onClick={() => handleUpdateCategories(categorie)}><span><FontAwesomeIcon icon={faPencil}></FontAwesomeIcon></span><span>Modifier</span></li>
                                                                <li className="deleteIcon" onClick={() => handleDeleteCategories(categorie.CategorieID)}><span><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon></span><span>Supprimer</span></li>
                                                            </ul>
                                                        )}
                                                    </span>
                                                </td>
                                            </tr>
                                        )) : <tr>
                                        <td colSpan="5" className="vide">VIDE</td>
                                    </tr>

                                    }
                                </tbody>
                            </table>


                        </div>

                    </div>
                    {ShowSousCategorie && <SousCategorieManager setsubcategorieCount={setsubcategorieCount} SousCategorieofCategorie={SousCategorieofCategorie} closeModalSouscategorie={() => setShowSousCategorie(false)} />}
                    {ShowCategorieDeleteconfirm && <CategorieConfirmdeleted setCategorie={setCategories} CategorieToDelete={CategorieToDelete} setrefreshCategorieList={() => setrefreshCategorie(prev => !prev)} closeModaldelete={() => setShowCategorieDeleteconfirm(false)} />}
                    {ShowCategorieAdd && <CategorieAdd CategorieToUpdate={CategorieToUpdate} setrefreshCategorieList={() => setrefreshCategorie(prev => !prev)} closeModalcategorieAdd={() => setShowCategorieAdd(false)} />}
                </div>

            </div>
        </div>
    )
}