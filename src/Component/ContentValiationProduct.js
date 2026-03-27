import React, { useEffect, useRef, useState } from "react";
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useCart } from './CartProvider';
import { useNavigate } from 'react-router-dom';
import { Autoplay, EffectFade } from "swiper/modules";
import { decryptData } from "./Decryptdata";
import axios from "axios";
import '../Style/ContentValiationProduct.css';
import PaymentInfos from "./PaymentInfos";
import useLocalStorage from "./Hook/UseLocalStorage";




// ------------------appelé dans ValidationStore------------------------------------------- 
export default function ContentValiationProduct({ setquery1, query1, productItems, setProductItems, setProductDetail, setHideHeader2 }) {
    const [showSkeleton, setShowSkeleton] = useState(false);
    const [ShowPaymentinfos, setShowPaymentinfos] = useState(false);
    const [customerProductChoose, SetCustomerProductChoose] = useState();
    const refProductItem = useRef(null);
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const RefOffset = useRef(0);
    const limit = 8;
    const [loading, setLoading] = useState(true);
    const loadingRef = useRef(false);
    const hasMoreRef = useRef(true);
    const { cartItems } = useCart();
    const [isCardProvider, setIsCardProvider] = useLocalStorage("isCardProvider", false);


    useEffect(() => {

        console.log("✅ ContentValiationProduct isCardProvider :", isCardProvider);

    }, []);


    const loadMoreProducts = () => {
        if (loadingRef.current || !hasMoreRef.current) return;

        setLoading(true);
        loadingRef.current = true;

        if (isCardProvider === true) {
            console.log("✅ Bonjour  :", isCardProvider);
            if (cartItems.length > 0) {
                // ✅ Met à jour les produits avec les éléments du panier
                setTimeout(() => {
                    setProductItems(cartItems);
                    setShowSkeleton(false);
                }, 3000);


                console.log("✅ Produits mis depuis le panier :", cartItems);
                // optionnel : bloquer le scroll infini après
                hasMoreRef.current = false;
            } else {
                // ⛔ panier encore vide → on ne fait rien
                console.log("⏳ En attente des éléments du panier...");
            }
        } else {
            console.log("✅ Bonsoir  :", isCardProvider);
            setTimeout(() => {
                axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/SelectInfinityScrollProduct2/?offset=${RefOffset.current}&limit=${limit}`, {
                    withCredentials: true
                }).then(
                    function (response) {
                        if (response.data.Status === 0) {
                            const decrypted = decryptData(response.data.Token);
                            if (decrypted) {
                                try {
                                    const newProducts = JSON.parse(decrypted);

                                    if (newProducts.length < limit) {
                                        RefOffset.current += newProducts.length;
                                        hasMoreRef.current = false;
                                    } else {
                                        RefOffset.current += limit;
                                        hasMoreRef.current = true;
                                    }

                                    setProductItems(prev => [...prev, ...newProducts]);

                                } catch (e) {
                                    console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                                }
                            } else {
                                console.error("Erreur lors du déchiffrement");
                            }
                        } else if (response.data.Status === 1) {
                            hasMoreRef.current = false;
                            setShowSkeleton(false);
                        }
                    }).catch(error => {
                        console.error("Erreur chargement:", error);
                        hasMoreRef.current = false;
                    }).finally(() => {
                        setLoading(false);
                        loadingRef.current = false;

                        setShowSkeleton(false);

                    });
            }, 3000);
        }


    };

    useEffect(() => {
        setShowSkeleton(true);
        loadMoreProducts();

    }, []);


    const handleScroll = () => {
        const scrollPosition = window.innerHeight + window.scrollY;
        const documentHeight = document.documentElement.offsetHeight;

        if (scrollPosition >= documentHeight - 10 && !loadingRef.current && hasMoreRef.current) {
            setShowSkeleton(true);
            // console.log("limit:", limit, "RefOffset:", RefOffset);
            loadMoreProducts();
        }

    };


    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);



    const handleAddToCart = (product) => {
        addToCart(product);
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
            if (typeof (setProductDetail) === 'function') {
                setProductDetail(Product);
            }
            navigate("/ProductSheet");
        }

    };


    useEffect(() => {
        if (query1 === undefined) {
            // ça veut dire qu'on a cliqué sur "Tous"
            RefOffset.current = 0;
            hasMoreRef.current = true;
            setProductItems([]);
            setShowSkeleton(true);
            loadMoreProducts();
        }
    }, [query1]);

    const handleseemore = () => {
        setquery1();
    }
    const handlebuyClick = (productItem) => {
        SetCustomerProductChoose(productItem);
        setShowPaymentinfos(true);
    }

    useEffect(() => {
        document.body.classList.remove("no-scroll");
        if (ShowPaymentinfos) {
            document.body.classList.add("no-scroll"); // ✅ Bloquer le scroll
        } else {
            document.body.classList.remove("no-scroll"); // ✅ Réactiver le scroll
        }

        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };
    }, [ShowPaymentinfos]);




    return (
        <div className="ContentValiationProduct-bloc">
            {(isCardProvider === true) &&
                <div className="btn_valided">
                    <button id="blinking-button" onClick={() => handlebuyClick(cartItems)}>Valider le panier</button>
                </div>
            }
            <div className="ContentValiationProduct">

                {productItems.length > 0 ? (
                    <>
                        {productItems.map((productItem, index) =>

                            <div className="inner-ValiationProduct" key={index} >   {/* onClick={(event) => handleProductClick(event, productItem)} ref={refProductItem} */}


                                <div className="ValiationProduct-images">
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

                                <div className='description'>
                                    {productItem.Description}
                                </div>

                                <div className='ValiationProduct-description'>

                                    <div className='content-prix'>
                                        <span className='prix'>
                                            {productItem.Price} $
                                        </span>
                                        {isCardProvider === false && <span className='buy'>
                                            <button onClick={() => handlebuyClick(productItem)}>Acheter</button>
                                        </span>}
                                        {/* <span className='Add-to-cart'>
                                            <FontAwesomeIcon icon={faCartPlus} className='cart-icon' onClick={() => handleAddToCart(productItem)} />
                                        </span> */}
                                    </div>
                                </div>
                            </div>
                        )
                        }

                    </>

                ) : ((!showSkeleton) &&
                    <div className="no-Product">
                        <div className="cartempty">
                            <h1>
                                Oups ! Aucun Produit retrouvé.
                            </h1>
                            <p> Découvrez d'autres produits.</p>
                        </div>
                    </div>
                )}

                {(showSkeleton || productItems.length === 0) && (
                    Array.from({ length: limit }).map((_, index) => (
                        <div className="inner-ValiationProduct" key={index}>
                            <div className="ValiationProduct-images">
                                {/* <Skeleton height={260} borderRadius={20} /> */}
                                <Skeleton className="skeleton-image" />
                            </div>
                            <div className='ValiationProduct-description'>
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
                )
                }

                {ShowPaymentinfos && <PaymentInfos
                    CustomerProductChoose={customerProductChoose}
                    closeModalPaymentinfos={() => setShowPaymentinfos(false)}
                />}

            </div>

            {query1 ? (
                <button onClick={handleseemore} className="seemore">voir Tous</button>
            ) : (!hasMoreRef.current) && (
                <div className="end-of-products">
                    <p>✔ Tous les produits ont été affichés.</p>
                </div>
            )}
        </div>
    )
}
