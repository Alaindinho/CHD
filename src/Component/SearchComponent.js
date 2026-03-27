import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { decryptData } from "./Decryptdata";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import ButtonLoader1 from "./BackOffice/ButtonLoader1";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import '../Style/SearchComponent.css';
import { useNavigate } from "react-router-dom";

export default function SearchComponent({ setquery1, setQuerySearch, setProductItems, setCategories, sourceRef, setProductDetail, setHideHeader2 }) {
    const [loading2, setloading2] = useState(false);
    const [query, setquery] = useState();
    const searchRef = useRef(null);
    const suggestionRef = useRef(null);
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [suggestions, setsuggestions] = useState([]);
    const [showLoader, setshowLoader] = useState(false);
    const navigate = useNavigate();

    

    //-------input search
    const handlefocus = () => {
        setIsInputFocus(true);
    }

    const handleblur = () => {
        setIsInputFocus(false);
    }

    const handleChange = (event) => {
        const value = event.target.value;
        // const name  = event.target.name; 

        setquery(value);
        setsuggestions([]);

        if (value.length > 0) {
            getdatasearch(value);
        }

    }

    //-------chercher le nom du produit dans le bd

    const getdatasearch = (query) => {
        setshowLoader(true);
        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findproduct/${query}/${sourceRef}`, {
                withCredentials: true
            }).then(
                function (Response) {

                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);

                                setsuggestions(token);
                            } catch (e) {

                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else if ((Response.data.Status === 1)) {
                        setsuggestions([]);
                        console.log("No Data :", Response.data);
                    } else {
                        console.log("Probleme :", Response.data);
                    }
                }).finally(() => {
                    setshowLoader(false);
                });
        }, 3000);


    }

    //fonction qui recherche un produit
    const handlefind = (query) => {

        setloading2(true);
        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findproduct/${query}/${sourceRef}`, {
                withCredentials: true
            }).then(
                function (Response) {

                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);
                                setProductItems(token);
                                setQuerySearch(query);
                                if (searchRef.current) searchRef.current.value = null;

                            } catch (e) {
                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else if (Response.data.Status === 1) {
                        console.log("No Data :", Response.data);
                        setCategories([]);
                        setProductItems([]);
                        setQuerySearch(query);
                        if (searchRef.current) searchRef.current.value = null;
                    }
                }).finally(() => {
                    setloading2(false);
                });

        }, 3000);
    }

    const handleSubmitsearch = (e) => {
        e.preventDefault();

        if (query.trim() !== "") {
            handlefind(query.trim());
        }
        setquery1(query);
        setquery();
    };

    const handleProductClick = (Product) => {
     
        if (typeof (setHideHeader2) === 'function') {
            setHideHeader2(true);
        }

        if (typeof (setProductDetail) === 'function') {
            setProductDetail(Product);
        }
        navigate("/ProductSheet");

    }

    return (
        <div className='input-search-content' >
            <form onSubmit={handleSubmitsearch}>
                <div className="input-search" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                    <input
                        type="search"
                        name="search"
                        value={query}
                        placeholder="Rechercher un Produit"
                        onChange={handleChange}
                        onFocus={handlefocus}
                        onBlur={handleblur}
                        autocomplete="off"
                        ref={searchRef}
                        required
                    />
                    <button>
                        {!loading2 ? <FontAwesomeIcon icon={faSearch} /> : <ButtonLoader1 />}
                    </button>
                </div>
            </form>
            <div className={`suggestion-search ${query !== '' && query ? '' : 'empty'}`} ref={suggestionRef}>
                {showLoader && <div className="contentLoader"><ButtonLoader1 /></div>}
                {suggestions.length > 0 ?
                    suggestions.map((suggestion, index) => (
                        <div key={index} className="ProductItems" onClick={() => handleProductClick(suggestion)}>
                            {suggestion.ProductImages &&
                                JSON.parse(suggestion.ProductImages).slice(0, 1).map((image, index) =>
                                    <div className="ProductImage" key={index}>
                                        <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} alt="photo" />
                                    </div>
                                )

                            }
                            <div className="ProductName">
                                {suggestion.ProductName}
                            </div>
                        </div>

                    )) : !showLoader && query !== '' && (<div className="introuvable">Produit introuvable</div>)}
            </div>

        </div>
    )

}