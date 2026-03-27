import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/CategorieManager.css";
import { faPencil, faSearch, faTimes, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import axios from "axios";
import { Link } from "react-router-dom";
import ButtonLoader1 from "./ButtonLoader1";
import { CirclePlus, EllipsisVertical } from "lucide-react";
import SousCategorieAdd from "./SousCategorieAdd";
import SubCategoriedeleted from "./SubCategoriedeleted";
// import CategorieAdd from "./CategorieAdd";
// import CategorieConfirmdeleted from "./CategorieConfirmdeleted";

export default function SousCategorieManager({ setsubcategorieCount, SousCategorieofCategorie, closeModalSouscategorie }) {
    const RefcloseModal = useRef(null);
    const [SousCategories, setSousCategories] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [query, setquery] = useState();
    const [loading, setloading] = useState(false);
    const [ShowSousCategorieAdd, setShowSousCategorieAdd] = useState(false);
    const [refreshSousCategorie, setrefreshSousCategorie] = useState(false);
    const [ShowSubCategorieDelete, setShowSubCategorieDelete] = useState(false);
    const [SubCategorieToDelete, setSubCategorieToDelete] = useState();
    const [SousCategorieToUpdate, setSousCategorieToUpdate] = useState();
    const [SeclecedSubCategorieID, setSeclecedSubCategorieID] = useState(null);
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
            handlefindSousCategorieAuto(value);
        } else {
            GetSubCategorieData();
        }

    }

    //-------SousCatégorie Datas--------------------------

    const GetSubCategorieData = () => {


        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getSubCategorieData/${SousCategorieofCategorie.CategorieID}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setSousCategories(token);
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
        GetSubCategorieData();
        setsubcategorieCount(SousCategories.length);

    }, [refreshSousCategorie]);
    //-------chercher le nom des catégories dans la bd

    const handlefindSousCategorieAuto = (query) => {


        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getSubCategorieSearch/${query}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setSousCategories(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                    setSousCategories([]);
                }
            });
    }

    const handlefind = (query) => {

        setloading(true);
        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getSubCategorieSearch/${query}`, {
                withCredentials: true
            }).then(
                function (Response) {
                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);

                                setSousCategories(token);
                                // setquery([]);
                            } catch (e) {
                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else {
                        console.log("No Data :", Response.data);
                        setSousCategories([]);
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
            closeModalSouscategorie();
        }
    }
    const handleMenuclickOutside = (event) => {
        if (categorieMenuRef.current && !categorieMenuRef.current.contains(event.target) && !event.target.closest(".btn_option") && !event.target.closest("li")) {
            setSeclecedSubCategorieID(null);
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

    const OpenSousCategoriemenu = (SubcategorieID) => {

        setSeclecedSubCategorieID(SeclecedSubCategorieID === SubcategorieID ? null : SubcategorieID);
    }

    const handleDeletesubCategories = (SubcategorieID) => {
        setShowSubCategorieDelete(true);
        setSubCategorieToDelete(SubcategorieID);
    }

    const handleUpdateSousCategories = (sousCategorie) => {
        setSousCategorieToUpdate(sousCategorie);
        setShowSousCategorieAdd(true);

    }
    const handleSousCategorieAdd = () => {
        setSousCategorieToUpdate('');
        setShowSousCategorieAdd(true);

    }



    return (
        <div className="modal-overlaySouscategorie">

            <div className="modal-contentcategorie" ref={RefcloseModal}>
                <div onClick={closeModalSouscategorie} className="closeModalcategorie"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="CategorieManagerContent">
                    <div className="CategorieManagerHeader">
                        <div className="Categorie_Btn_content">
                            <div className='input-search-contentCategorie' >
                                <form onSubmit={handleSubmitsearch}>
                                    <div className="input-searchCategorie" style={{ border: IsInputFocus ? '4px solid #1CF0D7' : '' }}>
                                        <input
                                            type="search"
                                            name="search"
                                            value={query}
                                            placeholder="Entrer le nom de la sous-catégorie"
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
                            <Link> <span className="Btn-AddCategorie" onClick={handleSousCategorieAdd}> <CirclePlus /><span>Ajouter une Sous-catégorie</span></span></Link>
                        </div>

                    </div>

                    <div className="categorieList">
                        <h1>{SousCategorieofCategorie.CategorieName}</h1>
                        <div className="categorieListContent">
                            <table>
                                <thead>
                                    <tr> {/* Utilisation correcte de <tr> */}
                                        <th>N°</th>
                                        <th>Nom de la sous-catégorie</th>
                                        <th>Description</th>
                                        <th>Option</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {SousCategories.length > 0 ? (
                                        SousCategories.map((sousCategorie, index) =>
                                            <tr key={index}>
                                                <td id="index">{index}</td>
                                                <td id="name">{sousCategorie.SubcategorieName}</td>
                                                <td id="description">{sousCategorie.Description}</td>
                                                <td id="option" className="option">
                                                    <span className="btn_option" onClick={() => OpenSousCategoriemenu(sousCategorie.SubcategorieID)}>
                                                        <EllipsisVertical className="menu" />
                                                    </span>
                                                    <span className="Categoriemenu" onClick={() => OpenSousCategoriemenu(sousCategorie.SubcategorieID)} ref={categorieMenuRef}>

                                                        {(SeclecedSubCategorieID === sousCategorie.SubcategorieID) && (
                                                            <ul className="categoriemenulist"  >
                                                                <li className="updateIcon" onClick={() => handleUpdateSousCategories(sousCategorie)}><span><FontAwesomeIcon icon={faPencil}></FontAwesomeIcon></span>Modifier</li>
                                                                <li className="deleteIcon" onClick={() => handleDeletesubCategories(sousCategorie.SubcategorieID)}><span><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon></span>Supprimer</li>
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
                    {ShowSubCategorieDelete && <SubCategoriedeleted setSubCategories={setSousCategories} SubCategorieToDelete={SubCategorieToDelete} setrefreshSubCategorie={() => setrefreshSousCategorie(prev => !prev)} closeModaldelete={() => setShowSubCategorieDelete(false)} />}
                    {ShowSousCategorieAdd && <SousCategorieAdd CategorieID={SousCategorieofCategorie.CategorieID} SousCategorieToUpdate={SousCategorieToUpdate} setrefreshSousCategorie={() => setrefreshSousCategorie(prev => !prev)} closeModalSouscategorieAdd={() => setShowSousCategorieAdd(false)} />}
                </div>

            </div>
        </div>
    )
}