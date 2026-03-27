import "../../Style/BackOffice/OrderManager.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCheckSquare,faSearch, faTrash } from "@fortawesome/free-solid-svg-icons"
import { useEffect, useRef, useState } from "react";
import { decryptData } from "../Decryptdata";
import ButtonLoader1 from "./ButtonLoader1";
import axios from "axios";
import { EllipsisVertical, PlusSquare } from "lucide-react";
// import CategorieManager from "./CategorieManager";
import Pagination from "./Pagination";
// import Productdeleted from "./Productdeleted";
import OrderProduct from "./OrderProduct";
import OrderValided from "./OrderValided";

export default function OrderManager() {
    const [orders, setOrder] = useState([]);
    const [IsInputFocus, setIsInputFocus] = useState(false);
    const [query, setquery] = useState();
    const [loading, setloading] = useState(false);
    const [modalOrderProduct, setShowModalOrderProduct] = useState(false);
    const [productList, setproductList] = useState(false);
    const [OrderTocheck, setOrderTocheck] = useState();
    const [showOrderTocheck, setShowOrderTocheck] = useState(false);
    const [refreshOrderTocheck, setrefreshOrderTocheck] = useState(false);
    const [SelectedOrderID, setSelectedOrderID] = useState(null);
    const [categoryFocus, setCategoryFocus] = useState(0);
    const orderMenuRef = useRef(null);
    const searchRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);                                // fonction qui stock la page actuelle
    const itemsPerPage = 10;                                                         //nombre de produit par page

    // Calculer les indices de début et de fin
    const indexOfLastItem = currentPage * itemsPerPage;                             // l'indice du dernier element de la page actuelle
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;                        // l'indice du premier element de la page actuelle
    const currentPageItems = orders.slice(indexOfFirstItem, indexOfLastItem);     //extraire du tableau de produit les element actuel a afficher 
    const totalPages = Math.ceil(orders.length / itemsPerPage);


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
            //rechercher des commandes sur le numero du destinataire
            handlefindOrder(value);
        } else {
            GetOrder(categoryFocus);
        }

    }


    //-------Order Datas--------------------------

    const GetOrder = (category) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getOrderData/${category}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setOrder(token);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setOrder([]);
                } else {
                    console.log("No Data :", Response.data);
                }
            });
    }

    useEffect(() => {
        GetOrder(categoryFocus);
    }, [categoryFocus, refreshOrderTocheck]);

    //-------chercher live d'une commande avec le numero du destinataire dans le bd
    const handlefindOrder = (query) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findOrder/${query}/${categoryFocus}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            setOrder(token);
                            // setquery([]);
                        } catch (e) {

                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if ((Response.data.Status === 1)) {
                    setOrder([]);
                    console.log("No Data :", Response.data);
                } else {
                    console.log("Probleme :", Response.data);
                }
            });
    }


    //-------chercher click sur search d'une commande avec le numero du destinataire dans le bd
    const handlefindOrdersearch = (query) => {
        setloading(true);

        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/findOrder/${query}/${categoryFocus}`, {
                withCredentials: true
            }).then(
                function (Response) {
                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);

                                setOrder(token);
                                // setquery([]);
                            } catch (e) {

                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else if ((Response.data.Status === 1)) {
                        setOrder([]);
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

            handlefindOrdersearch(query);
        }
    };


    const OpenCategoriemenu = (orderID) => {
        setSelectedOrderID(SelectedOrderID === orderID ? null : orderID);
    }

    // const handleDeleteOrder = (orderID) => {
    //     setShowOrderDelete(true);
    //     setOrderToDelete(orderID);
    // }

    const handleValidedOrder = (order) => {
        setOrderTocheck(order);
        setShowOrderTocheck(true);
    }


    const handleMenuclickOutside = (event) => {
        if (orderMenuRef.current && !orderMenuRef.current.contains(event.target) && !event.target.closest(".btn_option") && !event.target.closest("li")) {
            setSelectedOrderID(null);
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleMenuclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleMenuclickOutside);
        };
    }, []);

    const HandleCategoryClick = (index) => {

        setquery();
        searchRef.current.value = null;
        GetOrder(index);
        setCategoryFocus(index);
    }
    
    const handleOpenOrderProduct = (items) => {
        console.log('items', items);
        
        setproductList(items);
        setShowModalOrderProduct(true);

    }

    const normalizeProducts = (products) => {
        if (Array.isArray(products)) return products;

        if (typeof products === "string") {
            try {
                const parsed = JSON.parse(products);
                return Array.isArray(parsed) ? parsed : [parsed];
            } catch (e) {
                console.error("Erreur de parsing JSON :", e);
                return [];
            }
        }

        if (typeof products === "object" && products !== null) {
            return [products]; // un seul objet
        }

        return [];
    }

      useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (modalOrderProduct) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [modalOrderProduct]);



    return (
        <div className="ProductManagerContent">
            <div className="OrderManagerHeader">
                    <div className='input-search-contentProduct' >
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
                                    ref={searchRef}
                                    autoComplete="off"
                                    required
                                />
                                <button type="submit">
                                    {!loading ? <FontAwesomeIcon icon={faSearch} /> : <ButtonLoader1 />}
                                </button>
                            </div>
                        </form>
                    </div>
            </div>
            <div className="ligne"></div>
            <div className="menuCategory-Content">
                <div className={`menuCategory ${categoryFocus === 0 ? "menuCategoryfocus" : "menuCategory"}`} onClick={() => HandleCategoryClick(0)}>Tous</div>
                <div className={`menuCategory ${categoryFocus === 1 ? "menuCategoryfocus" : "menuCategory"}`} onClick={() => HandleCategoryClick(1)}>Traitée</div>
                <div className={`menuCategory ${categoryFocus === 2 ? "menuCategoryfocus" : "menuCategory"}`} onClick={() => HandleCategoryClick(2)}>Non Traitée</div>

            </div>

            <div className="productListContent">
                <table>
                    <thead>
                        <tr>
                            <th>PRODUIT</th>
                            <th>CLIENT</th>
                            <th>NOM DESTINATAIRE</th>
                            <th>ADRESSE DESTINATAIRE</th>
                            <th>TELEPHONE DESTINATAIRE</th>
                            <th>MONTANT</th>
                            <th>IDTRANSACTION</th>
                            <th>STATUS</th>
                            <th>DATE</th>
                            <th>DATE VALIDATION</th>
                           {categoryFocus !== 1 && <th>OPTIONS</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {currentPageItems.length > 0 ? (
                            currentPageItems.map((order) => (

                                <tr key={order.CommandeID}>

                                    <td>
                                        {(() => {
                                            const products = normalizeProducts(order.Products);

                                            return products.length > 1 ? (
                                                <span className="btn_product">
                                                    {products.slice(0, 1).map((product) => (
                                                        <span key={product.ProductID}>{product.ProductName}</span>
                                                    ))}

                                                    <span>
                                                        <PlusSquare className="EllipsisVerticalmenu" onClick={() => handleOpenOrderProduct(products)} />
                                                    </span>

                                                </span>
                                            ) : (
                                                <span className="btn_option">
                                                    {products.slice(0, 1).map((product) => (
                                                        <span key={product.ProductID}>{product.ProductName}</span>
                                                    ))}
                                                </span>
                                            );
                                        })()}
                                    </td>

                                    <td>{order.CustomerName}</td>
                                    <td>{order.ReciverName}</td>
                                    <td>{order.ReciverAdress}</td>
                                    <td>{order.ReciverPhone}</td>
                                    <td>{order.Amount}</td>
                                    <td>{order.ReferencePaiement}</td>
                                    <td><span className="satus" style={{ backgroundColor: order.Status === 'en attente'? '	#ffa94d' : order.Status === 'livree'? '#28a745':'' }}>{order.Status}</span></td>
                                    <td>{order.CommandDate}</td>
                                    <td>{order.ValidationDate}</td>
                                   {categoryFocus !== 1 && <td id="option" className="productoption">
                                        { order.Status !== 'livree' && <span className="btn_option" onClick={() => OpenCategoriemenu(order.CommandeID)}>
                                            <EllipsisVertical className="EllipsisVerticalmenu" />
                                        </span>}
                                        <span className="Productmenu" onClick={() => OpenCategoriemenu(order.CommandeID)} ref={orderMenuRef}>

                                            {(SelectedOrderID === order.CommandeID) && (
                                                <ul className="productmenulist"  >
                                                    <li className="publishIcon" onClick={() => handleValidedOrder(order)}><span><FontAwesomeIcon icon={faCheckSquare}></FontAwesomeIcon></span>Valider</li>
                                                    <li className="deleteIcon"><span><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon></span>Supprimer</li>
                                                </ul>
                                            )}
                                        </span>
                                    </td>}
                                </tr>
                            ))) :
                            <tr>
                                <td colSpan="11" className="vide">VIDE</td>
                            </tr>
                        }
                    </tbody>

                </table>

            </div>
            <div className="pagination">
                <Pagination totalPages={totalPages} currentPage={currentPage} setCurrentPage={setCurrentPage} />
            </div>

            {modalOrderProduct && <OrderProduct productList={productList} closeModalOrderProduct={() => setShowModalOrderProduct(false)} />}
            {showOrderTocheck && <OrderValided OrderTocheck={OrderTocheck} setrefreshOrderTocheck={() => setrefreshOrderTocheck(prev => !prev)} closeModalOrderTocheck={() => setShowOrderTocheck(false)} />}
        </div>
    )
}