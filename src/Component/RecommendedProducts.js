import axios from "axios";
import { decryptData } from "./Decryptdata";
import { faCartPlus, faCheckDouble, faEye, faHeart } from "@fortawesome/free-solid-svg-icons";
import "../Style/RecommendedProducts.css";

import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useCart } from "./CartProvider";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import AlertMessage from "./AlertMessage";
import useSession from "./UseSession";



export default function RecommendedProducts({ setProductDetail, setHideHeader2 }) {
    const [RecommendedProducts, setRecommendedProducts] = useState([]);
    const [showloader, setshowloader] = useState(false);
    const [datavisible, setDatavisible] = useState(10);
    const [showSkeleton, setShowSkeleton] = useState(true);
    const [cartProductID, setcartProductID] = useState(false);
    const [cartloading, setCartloading] = useState(false);
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);
    const refProductItem = useRef(null);
    const { addToCart } = useCart();
    const navigate = useNavigate();


    const handleAddToCart = (product) => {
        if (!isSessionActive) {
            setShowAlertMessage(true);
        } else {
            setcartProductID(product.ProductID);
            setCartloading(true);
            setTimeout(() => {
                setCartloading(false);
                addToCart(product);
            }, 3000);
        }


    }

    const LoadService = () => {
        setTimeout(() => {
            setDatavisible(prevsetDatavisible => prevsetDatavisible + 8);
            setshowloader(false);

        }, 3000);
        setshowloader(true);
    }

    const handleSelectAllProduct = () => {
        setShowSkeleton(true);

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
                            setRecommendedProducts(token);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    console.log("No Data :", Response.data);
                    setRecommendedProducts([]);
                }
            }).finally(() =>
                setShowSkeleton(false)
            );
    };


    useEffect(() => {
        handleSelectAllProduct();
    }, []);

    const handleOnMouseEnter = (swiper) => {
        swiper && swiper.autoplay.stop();
    };

    const handleOnMouseLeave = (swiper) => {
        swiper && swiper.autoplay.start();
    };

    const handleProductClick = (event, Product) => {
        setHideHeader2(true);
        if (refProductItem && !event.target.closest(".Add-to-cart")) {
            if (typeof (setProductDetail) === 'function') {
                setProductDetail(Product);
            }
            navigate("/ProductSheet");
        }
    }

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
        <div className="our-RecommendedProduct">
            <div className="RecommendedProduct-heasing">
                <h1>Produits Recommandés</h1>
                <div className="hr"></div>
            </div>


            <div className="RecommendedProduct">

                <div className="RecommendedProduct-contener">

                    {(RecommendedProducts.length > 0) ? (
                        (showSkeleton) ? (
                            Array.from({ length: RecommendedProducts.length < datavisible ? RecommendedProducts.length : datavisible }).map((_, index) => (
                                <div className="inner-RecommendedProduct" key={index}>
                                    <div className="RecommendedProduct-images">
                                        <Skeleton className="skeleton-image" />
                                    </div>
                                    <div className='RecommendedProduct-description'>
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
                            RecommendedProducts.slice(0, datavisible).map((productItem, index) =>

                                <div className="inner-RecommendedProduct" key={index} onClick={(event) => handleProductClick(event, productItem)} ref={refProductItem}>
                                    <div className="RecommendedProduct-icons">
                                        <FontAwesomeIcon icon={cartloading && cartProductID === productItem.ProductID ? faCheckDouble : faCartPlus} className='icon' onClick={() => handleAddToCart(productItem)} />
                                        <FontAwesomeIcon icon={faEye} className='icon' onClick={(event) => handleProductClick(event, productItem)} />
                                        <FontAwesomeIcon icon={faHeart} className='icon' />
                                    </div>
                                    <div className="RecommendedProduct-images">
                                        <Swiper

                                            modules={[EffectFade, Autoplay]}
                                            slidesPerView={1}
                                            pagination={{ clickable: true }}

                                            className="RecommendedProductsSwiperImage"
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
                                    <div className='description'>
                                        {productItem.Description}
                                    </div>
                                    <div className='RecommendedProduct-description'>
                                        <div className='content-prix'>
                                            <span className='prix'>
                                                {productItem.Price} $
                                            </span>
                                            <span className='Add-to-cart'>
                                                <FontAwesomeIcon icon={cartloading && cartProductID === productItem.ProductID ? faCheckDouble : faCartPlus} className='cart-icon' onClick={() => handleAddToCart(productItem)} />
                                            </span>
                                        </div>

                                        {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
                                    </div>
                                </div>
                            )
                    )

                        : (
                            <div className="no-Product">

                            </div>
                        )}
                </div>
                {/* {datavisible < RecommendedProducts.length &&
                        <div className="seemore_btn">
                            <button disabled={loading} style={{ cursor: loading ? "not-allowed" : "pointer" }} onClick={handleSeemore}>
                                {!loading ? <span><Plus />plus</span> : <span className="Chargement">Chargement</span>}{loading && <ButtonLoader />}
                            </button>
                        </div>
                    } */}



            </div>
            {/* {ServiceDatavisible < DataServices.length &&
                <button onClick={LoadService} className='More'> {!showloader ? <span>More<FontAwesomeIcon icon={faPlus} className='plus'></FontAwesomeIcon> </span> : <span>loading</span>}{showloader && <Loader1 />}</button>
            } */}

        </div>
    )
}




























