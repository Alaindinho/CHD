import Footer from "./Footer";
import Header from "./Header";
import '../Style/ProductSheet.css';
import { useEffect, useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCartPlus, faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { useCart } from "./CartProvider";
import { useNavigate } from "react-router-dom";
import { BadgeDollarSign, Crown, Handshake, Zap } from "lucide-react";
import happy from "../Assetes/womanhappy.png";
import shop from "../Assetes/shop.png";
import start from "../Assetes/shopOnline.png";
import ProductLayOut from "./ProductLayOut";
import { decryptData } from "./Decryptdata";
import axios from "axios";
import ButtonLoader1 from "./BackOffice/ButtonLoader1";


// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
// import required modules
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import AlertMessage from "./AlertMessage";
import useSession from "./UseSession";



export default function ProductSheet({ ProductDetail, setProductDetail, setProductItems, hideHeader2, setHideHeader2, setQuerySearch }) {
    const [isMenuFocus, setIsMenuFocus] = useState(1);
    const [items, setitems] = useState('Description');
    const images = ProductDetail.ProductImages ? JSON.parse(ProductDetail.ProductImages) : [];
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);

    const [thumbsSwiper, setThumbsSwiper] = useState(null);




    const handleAddToCart = (product) => {
        if (!isSessionActive) {
            setShowAlertMessage(true);
        } else {
            addToCart(product);
        }

    }

    const handleCartClick = (product) => {
        if (!isSessionActive) {
            setShowAlertMessage(true);
        } else {
            addToCart(product);
            if (typeof (setProductItems) === 'function') {
                setProductItems(null);
            }
            navigate("/CartPage");
        }

    };

    const handleMenuClick = (i) => {
        setIsMenuFocus(i);
        if (i === 1) {
            setitems('Description');
        } else if (i === 2) {
            setitems('Designation');
        } else {
            setitems('Avis');
        }
    };

    const handleSelectAllProduct = () => {
        
            axios.get('http://localhost:80/CecilehorizonDigitAPI/config/SelectAllProduct/', {
                withCredentials: true
            }).then(
                function (Response) {

                    if (Response.data.Status === 0) {
                        const encryptedDatas = Response.data.Token;

                        const decrypted = decryptData(encryptedDatas);
                        if (decrypted) {
                            try {
                                const token = JSON.parse(decrypted);
                                setQuerySearch("All");
                                setProductItems(token);
                                navigate("/Home");

                            } catch (e) {
                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }

                    } else if (Response.data.Status === 1) {
                        console.log("No Data :", Response.data);
                        setProductItems([]);
                    }
                });

        
    };

    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (ShowAlertMessage) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [ShowAlertMessage]);


    return (
        <div className="ProductSheet">
            <div className="ProductSheetheader">
                <Header setProductItems={setProductItems} hideHeader2={hideHeader2} setHideHeader2={setHideHeader2} />
            </div>
            <div className="ProductSheetBody">
                <div className="ProductDetails-Content">

                    <div className="ProductDetails">

                        <div className="ProductImage">
                            <Swiper
                                style={{
                                    '--swiper-navigation-color': '#fff',
                                    '--swiper-pagination-color': '#fff',
                                }}
                                loop={true}
                                slidesPerView={1}
                                thumbs={{ swiper: thumbsSwiper }}
                                modules={[FreeMode, Thumbs]}
                                className="ProductSheet-mySwiper2"
                            >

                                <div className="zoomImage">
                                    {images.length > 0 &&


                                        images.map((Image, index) =>
                                            <SwiperSlide key={index}>
                                                <div className="ZoomImagePreview">
                                                    <img
                                                        src={`http://localhost:80/CecilehorizonDigitAPI/config/${Image.replace('./', '')}`}
                                                        alt="miniImage"
                                                    />
                                                </div>
                                            </SwiperSlide>

                                        )
                                    }
                                </div>

                            </Swiper>
                            <Swiper
                                onSwiper={setThumbsSwiper}
                                loop={true}
                                spaceBetween={5}
                                slidesPerView={4}
                                freeMode={true}
                                watchSlidesProgress={true}
                                modules={[FreeMode, Navigation, Thumbs]}
                                className="ProductSheet-mySwiper"
                            >

                                <div className="miniImage">
                                    {ProductDetail.ProductImages &&
                                        images.map((Image, index) =>
                                            <SwiperSlide key={index}>
                                                <div className="imagePreviews"  >
                                                    <img
                                                        src={`http://localhost:80/CecilehorizonDigitAPI/config/${Image.replace('./', '')}`}
                                                        alt="miniImage"
                                                    />
                                                </div>
                                            </SwiperSlide>

                                        )
                                    }

                                </div>

                            </Swiper>
                        </div>

                        <div className="MiniDescription" onClick={() => { console.log("hello"); }} >
                            <div className="ProductName">
                                {ProductDetail.ProductName}
                            </div>
                            <div className="productPrice">
                                ${ProductDetail.Price}
                            </div>
                            <div className="descriptions-content">
                                <div className="descriptions">
                                    {ProductDetail.Description}
                                </div>
                                <span><a href="#ProductDescription"> voir plus</a></span>
                            </div>
                            <div className="garentie">
                                <div className="garentie-detail">
                                    <span className="icon"><Crown /></span>
                                    <span className="tag">
                                        <span className="tag1">Avis clients vérifiés</span>
                                        <span className="garentieDESC">
                                            Plus de 1 000 clients satisfaits
                                        </span>
                                    </span>
                                </div>
                                <div className="garentie-detail">
                                    <span className="icon"><Handshake /></span>
                                    <span className="tag">
                                        <span className="tag1">Garantie produit</span>
                                        <span className="garentieDESC">
                                            Garantie satisfait ou remboursé
                                        </span>
                                    </span>
                                </div>
                                <div className="garentie-detail">
                                    <span className="icon"><Zap /></span>
                                    <span className="tag">
                                        <span className="tag1">Livraison rapide</span>
                                        <span className="garentieDESC">
                                            Expédié en 24/48h
                                        </span>
                                    </span>
                                </div>
                                <div className="garentie-detail">
                                    <span className="icon"><BadgeDollarSign /></span>
                                    <span className="tag">
                                        <span className="tag1">Rentabilité</span>
                                        <span className="garentieDESC">
                                            Creez votre propre boutique en ligne a travers un achat
                                        </span>
                                    </span>
                                </div>
                            </div>
                            <div className="addtocart" >

                                <button onClick={() => handleAddToCart(ProductDetail)}>
                                    <span className="cart"><FontAwesomeIcon icon={faCartPlus} /></span>
                                </button>

                                <button onClick={() => handleCartClick(ProductDetail)}>
                                    Acheter maintenant  <span className="buy"><FontAwesomeIcon icon={faCartShopping} /></span>
                                </button>
                            </div>

                        </div>
                    </div>
                    <div className="ProductDescription-Bloc" id="ProductDescription">
                        <div className="menu-bloc">
                            <div className="menuTitle" onClick={() => handleMenuClick(1)} style={{ background: isMenuFocus === 1 ? ' #1CF0D7' : '' }}>Description</div>
                            <div className="menuTitle" onClick={() => handleMenuClick(2)} style={{ background: isMenuFocus === 2 ? ' #1CF0D7' : '' }}>Designation</div>
                            <div className="menuTitle" onClick={() => handleMenuClick(3)} style={{ background: isMenuFocus === 3 ? ' #1CF0D7' : '' }}>Avis</div>
                        </div>
                        <div className="ProductDescription-content">
                            {
                                items === 'Description' && ProductDetail.Description
                            }
                            {
                                items === 'Designation' && ProductDetail.Designation
                            }
                            {
                                items === 'Avis' && ''
                            }
                        </div>

                    </div>
                    <div className="authers-Product">
                        <ProductLayOut ProductDetail={ProductDetail} setProductDetail={setProductDetail} setHideHeader2={setHideHeader2} />
                    </div>
                    <div className='categorietitle'>
                        <span className="label">Produits Similaire</span>
                        <button onClick={handleSelectAllProduct}><span>Voir plus <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon></span></button>
                    </div>
                </div>


                <div className="invitation" onClick={() => { console.log("hello2"); }}>
                    <div className=" invitation-image">
                        <div className="happy">
                            <img src={happy}></img>
                        </div>

                        <div className="motivation">
                            <img src={start}></img>
                            <button>Creer ma Boutique</button>
                        </div>
                    </div>

                    <div className="stap">
                        <div className="stap-content">
                            <span className="stap-header">
                                <h1>Les 3 épates pour créer sa boutique en ligne sur Cecile Horizon</h1>
                            </span>
                            <span className="stap-body">
                                <span className="stap1">
                                    <span className="stapNum">1</span>
                                    <span className="text">
                                        <h2>Créer un compte</h2>
                                        <span>
                                            Pour commencer créer un votre compte sur
                                            Cecile Horizon Digit soit avec un lien de
                                            parrainage ou sans lien de parrainage.
                                        </span>

                                    </span>
                                </span>
                                <span className="stap2">
                                    <span className="stapNum">2</span>
                                    <span className="text">
                                        <h2>Acheter un produit</h2>
                                        <span>
                                            Une fois le compte créé,
                                            achetez un produit de 49$ parmi les
                                            produits que vous verrez sur la page d’achat produit.
                                        </span>
                                    </span>
                                </span>
                                <span className="stap3">
                                    <span className="stapNum">3</span>
                                    <span className="text">
                                        <h2>Obtener votre un numéro de boutique</h2>
                                        <span>
                                            Une fois les
                                            deux autres étapes validées, vous obtiendrez votre numéro de boutique unique par mail.
                                        </span>
                                    </span>
                                </span>
                            </span>

                        </div>

                        <img src={shop}></img>
                        <button>commencer</button>
                    </div>
                </div>
            </div>
            {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
            <div className="ProductSheetFooter">
                <Footer />
            </div>

        </div>
    )
}