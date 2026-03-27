import Footer from "./Footer";
import Header from "./Header";
import '../Style/CartPage.css';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faTrash } from "@fortawesome/free-solid-svg-icons";
import React, { useEffect, useState } from "react";
// import fleure from "../Assetes/calathea.jpg";
import SwiperProductsonSale from "./SwiperProductsonSale";
import mtnlogo from "../Assetes/MTN.jpeg";
import Orangelogo from "../Assetes/orangemoney.png";
import visacard from "../Assetes/visacard.png";
import mastercard from "../Assetes/mastercard.png";
import { useCart } from "./CartProvider";
import ProductResult from "./ProductResult";
import { useNavigate } from "react-router-dom";
import { UseSelectAllProduct } from "./UseSelectAllProduct";
import ButtonLoader1 from "./BackOffice/ButtonLoader1";
import OpenYourStore from "./OpenYourStore";
import ButtonLoader from "./BackOffice/ButtonLoader";
import axios from "axios";
import FAQ from "./FAQData";


export default function CartPage({ setProductItems, productItems, conditionItem, setConditionItem, setSource, source, querySearch, setQuerySearch, setProductDetail, setHideHeader2, setIsCardProvider, RefIsCardProvider }) {
    // const [quantity, setquantity] = useState(1);
    const { cartItems, removeFromCart, updateQuantity, setCartItems } = useCart();
    const navigate = useNavigate();
    const [loading, setloading] = useState(false);
    const [loadingCommand, setloadingCommand] = useState(false);
    const [CustomerSessionID, setCustomerSessionID] = useState();
    const selectAllProduct = UseSelectAllProduct();
    const customerSession = localStorage.getItem('customer');
    const [showCreateShopPrompt, setShowCreateShopPrompt] = useState(false);




    React.useEffect(() => {

        if (customerSession) {
            const customerSession1 = JSON.parse(customerSession);
            const SessionCustomerID = customerSession1.CustomerID;
            setCustomerSessionID(SessionCustomerID);
        }
    }, []);


    const handleSeeMore = () => {
        selectAllProduct(setQuerySearch, setProductItems, setloading);
    };

    const CartProductCount = cartItems.length;

    // console.log("Le panier a été mis à jour", cartItems);
    useEffect(() => {
        // Cet effet s'exécute à chaque changement de cartItems
        console.log("Le panier a été mis à jour", cartItems);
    }, [cartItems]); // L'effet se déclenche chaque fois que cartItems change

    const handleQuantityChange = (productId, e) => {
        const newQuantity = parseInt(e.target.value, 10);
        if (newQuantity > 0) {
            console.log(`Changing quantity of product ${productId} to ${newQuantity}`);
            updateQuantity(productId, newQuantity);
        }
    };

    const increment = (productId, currentQuantity) => {
        const newQuantity = currentQuantity + 1;
        console.log(`Incrementing quantity of product ${productId} to ${newQuantity}`);
        updateQuantity(productId, newQuantity);
    };

    const decrement = (productId, currentQuantity) => {
        if (currentQuantity > 1) {
            const newQuantity = currentQuantity - 1;
            console.log(`Decrementing quantity of product ${productId} to ${newQuantity}`);
            updateQuantity(productId, newQuantity);
        }
    };

    const handleRemoveProduct = (productId) => {
        removeFromCart(productId);
    };

    const handleDropCart = () => {
        setCartItems([]);
    };

    const handleProductClick = (Product) => {
        setHideHeader2(true);
        if (typeof (setProductDetail) === 'function') {
            setProductDetail(Product);
        }
        navigate("/ProductSheet");

    };

    const Total = cartItems.reduce((acc, Item) => acc + Item.Price * Item.Quantity, 0);


    // const handleQuantityChange = (event) => {
    //     const value = Number(event.target.value);
    //     if (value >= 1) {
    //         setquantity(value);
    //     }
    // }
    // const increment = (productId, prevquantity) => {
    //     const Quantity = prevquantity + 1;
    //     updateQuantity(productId, Quantity);
    // }

    // const decrement = (productId, prevquantity) => {
    //     const Quantity = (prevquantity > 1 ? prevquantity - 1 : prevquantity);
    //     updateQuantity(productId, Quantity);
    // }

    useEffect(() => {
        setSource("CartPage");
        // console.log("CartPage - productItems a changé :", productItems);
    }, [productItems]);

    const handleCreateStore = () => {

        // setIsCardProvider(true);
        if (Total >= 46) {
            setloadingCommand(true);
            setTimeout(() => {
                axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/SearchStoreExist/${CustomerSessionID}`, {
                    withCredentials: true
                }).then(
                    function (response) {
                        if (response.data.Status === 0) {
                            // positionnement ou  PaieAPI
                            alert('positionnement ou  PaieAPI');


                        } else if (response.data.Status === 1) {
                            setShowCreateShopPrompt(true);
                        }
                    }).catch(error => {
                        console.error("Erreur chargement:", error);

                    }).finally(() => {
                        setloadingCommand(false);
                    });
            }, 3000);
        } else {
            alert(' PaieAPI');
        }

    };

    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (showCreateShopPrompt) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [showCreateShopPrompt]);





    return (
        <div className="CartPage">
            <div className="CartPageheader">
                <Header setProductItems={setProductItems} conditionItem={conditionItem} setQuerySearch={setQuerySearch} />
            </div>
            <div className="CartPageBody">
                {
                    productItems ? (
                        <div className='categoryContent'>
                            <ProductResult
                                setConditionItem={setConditionItem}
                                setProductItems={setProductItems}
                                productItems={productItems}
                                source={source}
                                querySearch={querySearch}
                                setProductDetail={setProductDetail}
                                setHideHeader2={setHideHeader2}
                            />
                        </div>
                    ) : (
                        <div>
                            <div className="CartPagecontent">
                                <div className="CartPageProductContent">
                                 
                                    <div className="cartcount-content">
                                        <span className="cartcount">Ton panier({CartProductCount})</span>
                                        {CartProductCount !== 0 && <button className="magazin" onClick={handleDropCart}>Vider le panier</button>}
                                    </div>

                                    {CartProductCount === 0 ? (
                                        <div className="cartempty">
                                            <h1>
                                                Oups ! Votre panier est vide.
                                            </h1>
                                            <p> Découvrez nos produits et ajoutez-les à votre panier pour passer à la caisse.</p>

                                            <button
                                                disabled={loading}
                                                style={{ cursor: loading ? "not-allowed" : "pointer" }}
                                                className="magazin"
                                                onClick={handleSeeMore}
                                            >
                                                <div className="btn-content">
                                                    <span className="btn-text">
                                                        {!loading ? <span> Visiter les Produits <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span> : 'Chargement'}
                                                    </span>
                                                    <span className="btn-loader">{loading && <ButtonLoader />}</span>
                                                </div>
                                            </button>

                                            {/* <button className="magazin" onClick={handleSeeMore}>{loading ? <span className="btnloading"><span>Chargement</span> <span><ButtonLoader1 /></span></span> : <span> Visiter les Produits <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span>}</button> */}
                                        </div>
                                    ) : <div>
                                        {
                                            cartItems.map((Item, key) =>
                                                <div className="CartPageProduct" key={key}>

                                                    {Item.ProductImages &&
                                                        JSON.parse(Item.ProductImages).slice(0, 1).map((image, index) =>
                                                            <div className="CartPageImage" key={index} onClick={() => handleProductClick(Item)}>
                                                                <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} alt="photo" />
                                                            </div>
                                                        )

                                                    }
                                                    <div className="CartPageDescription">
                                                        <div className="CartPageProductname">
                                                            <div className="Productname">{Item.ProductName}</div>
                                                            <div className="Productprix">{Item.Price} $</div>
                                                        </div>
                                                        <div className="CartPageProductDesc">
                                                            {Item.Description}
                                                        </div>
                                                        <div className="CartPageProductQte">
                                                            <span className="btn-qte-content">
                                                                <button className="btn-qte" id="moin" onClick={() => decrement(Item.ProductID, Item.Quantity)}>-</button>
                                                                <input
                                                                    type="number"
                                                                    value={Item.Quantity}
                                                                    onChange={(event) => handleQuantityChange(Item.ProductID, event)}
                                                                />
                                                                <button className="btn-qte" id="plus" onClick={() => increment(Item.ProductID, Item.Quantity)}>+</button>
                                                                <button className="btn-qte" id="trash" onClick={() => handleRemoveProduct(Item.ProductID)}><FontAwesomeIcon icon={faTrash}></FontAwesomeIcon></button>
                                                            </span>
                                                            {Item.Quantity > 1 && <span className="prixQte">{Item.Quantity * Item.Price} $</span>}
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        }
                                    </div>}
                                </div>
                                <div className="CartPagePay">
                                    <div className="validecart">
                                        <h1>Resumé</h1>

                                        <div className="cartdetail">
                                            <span>Sous total</span>
                                            <span>{Total} $</span>
                                        </div>
                                        <div className="cartdetail">
                                            <span>Tax</span>
                                            <span>0</span>
                                        </div>
                                        <div className="cartdetail">
                                            <span>Total</span>
                                            <span>{Total} $</span>
                                        </div>

                                        {/* <button onClick={handleCreateStore}>{loadingCommand ? <span className="btnloading"><span>Chargement</span> <span><ButtonLoader /></span></span> : <span> Valider votre commande </span>}</button> */}

                                        <button
                                            disabled={loadingCommand}
                                            style={{ cursor: loadingCommand ? "not-allowed" : "pointer" }}
                                            className="Btn_validecart"
                                            id="Btn_validecart"
                                            onClick={handleCreateStore}
                                        >
                                            <div className="btn-content">
                                                <span className="btn-text">
                                                    {!loadingCommand ? 'Valider votre commande' : 'Chargement'}
                                                </span>
                                                <span className="btn-loader">{loadingCommand && <ButtonLoader />}</span>
                                            </div>
                                        </button>

                                        <fieldset>
                                            <legend>Paiement Disponible</legend>
                                            <div className="paymentlogo">
                                                <img src={mtnlogo} alt="Mobile money"></img>
                                                <img src={Orangelogo} alt="Orange money"></img>
                                                <img src={mastercard} alt="Master Card"></img>
                                                <img src={visacard} alt="visa Card"></img>
                                            </div>
                                        </fieldset>
                                    </div>
                                </div>


                                {showCreateShopPrompt && <OpenYourStore
                                    TotalCard={Total}
                                    closeModalOpenYourStore={() => setShowCreateShopPrompt(false)}
                                />}
                            </div>
                            <div className='Cartcategories'>
                                <div className='Cartcategoriegroup'>
                                    <div className="CartPageAutherproduct">
                                        <SwiperProductsonSale
                                            setProductDetail={setProductDetail}
                                            setHideHeader2={setHideHeader2}
                                        />
                                    </div>
                                    <h1 className='Cartcategorietitle'>
                                        <span>Produits en promotion</span>
                                        <button onClick={() => handleSeeMore('ProductOnSale')}><span> Voir plus <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span> </button>
                                    </h1>

                                </div>
                            </div>
                        </div>
                    )
                }

            </div>

            <div className="CartPageFooter">
                <Footer />
            </div>

        </div>
    )
}