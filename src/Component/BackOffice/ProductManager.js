import { Link } from "react-router-dom"
import "../../Style/BackOffice/ProductManager.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFilter, faPencil, faSearch, faTrash } from "@fortawesome/free-solid-svg-icons"
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import ButtonLoader1 from "./ButtonLoader1";
import axios from "axios";
import { CirclePlus, EllipsisVertical, Filter, FolderOpen, ListFilter } from "lucide-react";
import CategorieManager from "./CategorieManager";
import ProductPublishForm from "./ProductPublishForm";
import ProductAdd from "./ProductAdd";
import Pagination from "./Pagination";
import Productdeleted from "./Productdeleted";

export default function ProductManager() {
    const [Products, setProducts] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [query, setquery] = useState();
    const [loading, setloading] = useState(false);
    const [ShowCategorieManager, setShowCategorieManager] = useState(false);
    const [ShowProductAdd, setShowProductAdd] = useState(false);
    const [ShowPublishProduct, setShowPublishProduct] = useState(false);
    const [ShowProductDelete, setShowProductDelete] = useState(false);
    const [ProductToPublish, setProductToPublish] = useState();
    const [ProductToDelete, setProductToDelete] = useState();
    const [refreshProductList, setrefreshProductList] = useState(false);                             // fonction qui stock la page actuelle
    const [SeclecedProductID, setSeclecedProductID] = useState(null);
    const productMenuRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);                                // fonction qui stock la page actuelle
    const itemsPerPage = 10;                                                         //nombre de produit par page

    // Calculer les indices de début et de fin
    const indexOfLastItem = currentPage * itemsPerPage;                             // l'indice du dernier element de la page actuelle
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;                        // l'indice du premier element de la page actuelle
    const currentPageItems = Products.slice(indexOfFirstItem, indexOfLastItem);     //extraire du tableau de produit les element actuel a afficher 
    const totalPages = Math.ceil(Products.length / itemsPerPage);
    const sourceRef = useRef("header");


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
            handlefindProduct(value);
        } else {
            GetProduct('All');
        }

    }
    const handleFilter = (event) => {
        const value = event.target.value;
        const name = event.target.name;
        if (name === 'filter' && value !== '') {
            GetProduct(value);
        }

    }

    //-------Product Datas--------------------------

    const GetProduct = (value) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getProductData/${value}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setProducts(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setProducts([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        GetProduct('All');

    }, [refreshProductList]);

    //-------chercher le nom du produit dans le bd

    const handlefindProduct = (query) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findproduct/${query}/${sourceRef.current}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setProducts(token);
                            // setquery([]);
                        } catch (e) {

                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setProducts([]);
                    console.log("No Data :", Response.data);
                } else {
                    console.log("Probleme :", Response.data);
                }
            });
    }

    const handlefindProductsearch = (query) => {
        setloading(true);

        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findproduct/${query}/${sourceRef.current}`, {
                withCredentials: true
            }).then(
                function (Response) {
                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);

                                setProducts(token);
                                // setquery([]);
                            } catch (e) {

                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else if ((Response.data.Status === 1)) {
                        setProducts([]);
                    } else {
                        console.log("No Data :", Response.data);
                    }
                }).finally(() => {
                    setloading(false);
                });
        }, 3000);


    }

    const handleSubmitsearch = (e) => {
        e.preventDefault();
        if (query.trim() !== "") {
            handlefindProductsearch(query);
        }
    };

    const handleOpenCategorieModal = () => {
        setShowCategorieManager(true);
    };

    const OpenCategoriemenu = (ProductID) => {
        setSeclecedProductID(SeclecedProductID === ProductID ? null : ProductID);
    }

    const handleDeleteProduct = (ProductID) => {
        setShowProductDelete(true);
        setProductToDelete(ProductID);
    }

    const handlePublishProduct = (Product) => {
        setProductToPublish(Product);
        setShowPublishProduct(true);

    }


    const handleMenuclickOutside = (event) => {
        if (productMenuRef.current && !productMenuRef.current.contains(event.target) && !event.target.closest(".btn_option") && !event.target.closest("li")) {
            setSeclecedProductID(null);
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleMenuclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleMenuclickOutside);
        };
    }, []);

    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (ShowCategorieManager||ShowProductAdd) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [ShowCategorieManager, ShowProductAdd]);


    return (
        <div className="ProductManager">
            <div className="ProductManagerHeader">
                <div className="CategorieManager-btn">
                    <button onClick={handleOpenCategorieModal}><FolderOpen /><span>Gestion des Catégories</span></button>
                </div>
                <div className="Btn_content">
                    <div className='searchProductManager' >
                        <form onSubmit={handleSubmitsearch}>
                            <div className="input-searchProduct" style={{ border: IsInputFocus ? '2px solid #1CF0D7' : '' }}>
                                <input
                                    type="search"
                                    name="search"
                                    value={query}
                                    placeholder="Entrer le nom du produit"
                                    onChange={handleChange}
                                    onFocus={handlefocus}
                                    onBlur={handleblur}
                                    autoComplete="off"
                                    required
                                />
                                <button type="submit">
                                    {!loading ? <FontAwesomeIcon icon={faSearch} /> : <ButtonLoader1 />}
                                </button>
                            </div>
                        </form>
                    </div>
                    <span className="Btn-Addproduct" onClick={() => setShowProductAdd(true)}> <CirclePlus /><span>Ajouter un produit</span></span>
                </div>
            </div>
            <div className='searchProductManager1' >
                <form onSubmit={handleSubmitsearch}>
                    <div className="input-searchProduct" style={{ border: IsInputFocus ? '4px solid #1CF0D7' : '' }}>
                        <input
                            type="search"
                            name="search"
                            value={query}
                            placeholder="Entrer le nom du produit"
                            onChange={handleChange}
                            onFocus={handlefocus}
                            onBlur={handleblur}
                            autoComplete="off"
                            required
                        />
                        <button type="submit">
                            {!loading ? <FontAwesomeIcon icon={faSearch} /> : <ButtonLoader1 />}
                        </button>
                    </div>
                </form>
            </div>
            <div className="flterProduct">
                <label htmlFor="filter"><span>Filter</span><ListFilter color="gray" size={20} /></label>
                <select id="filter" onChange={handleFilter} name="filter">
                    <option value=''>--select--</option>
                    <option value='All'>Tous</option>
                    <option value='NoPublish'>Non Public</option>
                    <option value='Publish'>Publiés</option>
                </select>
            </div>
            <div className="productListContent">
                <table>
                    <thead>
                        <tr>
                            <th>NOM DU PRODUIT</th>
                            <th>PRIX</th>
                            <th>QUANTITÉ</th>
                            <th>IMAGES</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentPageItems.length > 0 ? (
                            currentPageItems.map((product) => (
                                <tr key={product.ProductID}>
                                    <td className="ProductName">{product.ProductName}</td>
                                    <td>{product.Price}</td>
                                    <td>{product.Stock}</td>
                                    <td>({product.ProductImages ? JSON.parse(product.ProductImages).length : 0})</td>
                                    <td id="option" className="productoption">
                                        <span className="btn_option" onClick={() => OpenCategoriemenu(product.ProductID)}>
                                            <EllipsisVertical className="EllipsisVerticalmenu" />
                                        </span>
                                        <span className="Productmenu" onClick={() => OpenCategoriemenu(product.ProductID)} ref={productMenuRef}>

                                            {(SeclecedProductID === product.ProductID) && (
                                                <ul className="productmenulist"  >
                                                    <li className="publishIcon" onClick={() => handlePublishProduct(product)}><span><FontAwesomeIcon icon={faPencil}></FontAwesomeIcon></span>Publier</li>
                                                    <li className="deleteIcon" onClick={() => handleDeleteProduct(product.ProductID)}><span><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon></span>Supprimer</li>
                                                </ul>
                                            )}
                                        </span>
                                    </td>
                                </tr>
                            ))) :
                            <tr>
                                <td colSpan="5" className="vide">VIDE</td>
                            </tr>
                        }
                    </tbody>

                </table>

            </div>
            <div className="pagination">
                <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />
            </div>

            {ShowProductAdd && <ProductAdd closeModalProductAdd={() => setShowProductAdd(false)} setrefreshProductList={() => setrefreshProductList(prev => !prev)} />}
            {ShowPublishProduct && <ProductPublishForm ProductToPublish={ProductToPublish} closeModalPublishProduct={() => setShowPublishProduct(false)} setrefreshProductList={() => setrefreshProductList(prev => !prev)} />}
            {ShowCategorieManager && <CategorieManager closeModalcategorie={() => setShowCategorieManager(false)} />}
            {ShowProductDelete && <Productdeleted setProducts={setProducts} ProductToDelete={ProductToDelete} setrefreshProductList={() => setrefreshProductList(prev => !prev)} closeModaldelete={() => setShowProductDelete(false)} />}
        </div>
    )
}