import React, { useEffect, useRef, useState } from "react";
import "../Style/ProductResult.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus, faEye, faHeart } from "@fortawesome/free-solid-svg-icons";
import { useCart } from "./CartProvider";
import { Plus } from "lucide-react";
import ButtonLoader from "./BackOffice/ButtonLoader";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { decryptData } from "./Decryptdata";
import axios from "axios";
import AlertMessage from "./AlertMessage";
import useSession from "./UseSession";




export default function ProductLayOut({ setProductDetail, setHideHeader2, ProductDetail }) {

    const [productItems, setProductItems] = useState([]);
    const [DataVisible, setDataVisible] = useState(8);
    const [loading, setloading] = useState(false);
    const [showSkeleton, setShowSkeleton] = useState(true);
    const navigate = useNavigate();
    const refProductItem = useRef(null);
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);


    const { addToCart } = useCart();



    useEffect(() => {
        setShowSkeleton(true);
        // On simule un délai de chargement
        const timer = setTimeout(() => {
            setShowSkeleton(false);
        }, 3000); // 2 secondes (tu peux ajuster)

        return () => clearTimeout(timer);
    }, [productItems]);


    //-------Get Products Datas by Categorie--------------------------

    const GetProductByCategorie = (ProductDetail) => {
        const ProductCategorie = ProductDetail.CategorieID;

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getProductBySameCategorie/${ProductCategorie}`, {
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

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {

                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    setProductItems([]);
                    console.log("No Data1 :", Response.data);
                }
            });
    }

    useEffect(() => {
        GetProductByCategorie(ProductDetail);
    }, []);


    const handleSeemore = () => {
        setloading(true);
        setTimeout(() => {
            setDataVisible(prevDataVisible => prevDataVisible + 8);
            setloading(false);
        }, 3000);
    }

    const handleAddToCart = (product) => {
        if (!isSessionActive) {
            setShowAlertMessage(true);
        } else {
            addToCart(product);
        }

    }



    const handleOnMouseEnter = (swiper) => {
        swiper && swiper.autoplay.stop();
    };

    const handleOnMouseLeave = (swiper) => {
        swiper && swiper.autoplay.start();
    };

    const handleProductClick = (event, Product) => {

        setHideHeader2(true);
        if (refProductItem && !event.target.closest(".Add-to-cart")) {
            window.scrollTo(0, 0);
            if (typeof (setProductDetail) === 'function') {
                setProductDetail(Product);
            }
            navigate("/ProductSheet");
        }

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

        <div class="main-content">

            <div className="products">
                <div className="products-contener">

                    {(productItems) && (
                        (showSkeleton) ? (
                            Array.from({ length: productItems.length < DataVisible ? productItems.length : DataVisible }).map((_, index) => (
                                <div className="inner-Products" key={index}>
                                    <div className="Products-images">
                                        {/* <Skeleton height={300} borderRadius={20} /> */}
                                        <Skeleton className="skeleton-image" />
                                    </div>
                                    <div className='Products-description'>
                                        <div className='description'>
                                            <Skeleton count={2} />
                                        </div>

                                        <div className='content-prix'>
                                            <Skeleton width={60} height={30} />
                                            <Skeleton circle width={30} height={30} style={{ marginLeft: '10px' }} />
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) :
                            productItems.slice(0, DataVisible).map((productItem, index) =>

                                <div className="inner-Products" key={index} onClick={(event) => handleProductClick(event, productItem)} ref={refProductItem}>

                                    <div className="Products-images">
                                        <Swiper

                                            modules={[EffectFade, Autoplay]}
                                            slidesPerView={1}
                                            pagination={{ clickable: true }}

                                            className="mySwiperImage"
                                            autoplay={{
                                                delay: 6000,
                                                disableOnInteraction: false,
                                                pauseOnMouseEnter: false,
                                            }}
                                            loop={true}
                                            speed={3000} // Durée de la transition en millisecondes
                                            effect="fade" // Effet de transition

                                        >

                                            {productItem.ProductImages &&
                                                JSON.parse(productItem.ProductImages).map((images, index) =>
                                                    <SwiperSlide key={index}>

                                                        <img
                                                            src={`http://localhost:80/CecilehorizonDigitAPI/config/${images.replace('./', '')}`}
                                                            alt="product Image"
                                                            onMouseEnter={(e) => handleOnMouseEnter(e.target.closest('.swiper').swiper)}
                                                            onMouseLeave={(e) => handleOnMouseLeave(e.target.closest('.swiper').swiper)}
                                                        />
                                                    </SwiperSlide>

                                                )}
                                        </Swiper>
                                    </div>

                                    <div className="Products-icons">
                                        <FontAwesomeIcon icon={faCartPlus} className='icon' onClick={(event) => { event.stopPropagation(); handleAddToCart(productItem); }} />
                                        <FontAwesomeIcon icon={faEye} className='icon' onClick={(event) => handleProductClick(event, productItem)} />
                                        <FontAwesomeIcon icon={faHeart} className='icon' />
                                    </div>

                                    <div className='Products-description'>
                                        <div className='description'>
                                            {productItem.Description}
                                        </div>

                                        <div className='content-prix'>
                                            <span className='prix'>
                                                {productItem.Price} $
                                            </span>
                                            <span className='Add-to-cart'>
                                                <FontAwesomeIcon icon={faCartPlus} className='cart-icon' onClick={(event) => { event.stopPropagation(); handleAddToCart(productItem); }} />
                                            </span>
                                        </div>
                                        {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
                                    </div>
                                </div>
                            )
                    )}
                </div>
                {DataVisible < productItems.length &&
                    <div className="seemore_btn">
                        <button disabled={loading} style={{ cursor: loading ? "not-allowed" : "pointer" }} onClick={handleSeemore}>
                            {!loading ? <span><Plus />plus</span> : <span className="Chargement">Chargement</span>}{loading && <ButtonLoader />}
                        </button>
                    </div>
                }

            </div>
        </div>
    );
}