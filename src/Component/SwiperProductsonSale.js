import React, { useEffect, useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore from 'swiper';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import '../Style/SwiperProductsonSale.css';

// import required modules
import { Autoplay, Navigation } from 'swiper/modules';
import axios from 'axios';
import { decryptData } from './Decryptdata';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCaretLeft, faCaretRight, faCartPlus, faCheckDouble, faEye, faHeart } from '@fortawesome/free-solid-svg-icons';
import { useCart } from './CartProvider';
import { useNavigate } from 'react-router-dom';
import useSession from './UseSession';
import AlertMessage from './AlertMessage';

export default function SwiperProductsonSale({ setProductDetail, setHideHeader2 }) {
    const [ProductsonSale, setProductsonSale] = useState([]);
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [cartProductID, setcartProductID] = useState(false);
    const [cartloading, setCartloading] = useState(false);
    SwiperCore.use([Navigation, Autoplay]);
    const nextButtonRef = useRef(null);
    const prevButtonRef = useRef(null);
    const swiperRef = useRef(null);
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const refProductItem = useRef(null);
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);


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


    const handleSelectAllProduct = (swiperInstance) => {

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
                            setProductsonSale(token);
                            if (swiperInstance) {
                                swiperInstance.update();
                            }
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    console.log("No Data :", Response.data);
                    setProductsonSale([]);
                }
            });


    };


    useEffect(() => {
        handleSelectAllProduct(swiperInstance);
    }, [swiperInstance]);


    // arreter le défilement des slider quand le curseur est positionné sur un 
    const handleMouseEnter = () => {
        if (swiperInstance) {
            swiperInstance.autoplay.stop();
        }
    };

    const handleMouseLeave = () => {
        if (swiperInstance) {
            swiperInstance.autoplay.start();
        }
    };

    // Fonction pour aller à la slide suivante
    const goToNextSlide = () => {
        if (swiperRef.current) {
            swiperRef.current.swiper.slideNext();
        }
    };

    // Fonction pour revenir à la slide précédente
    const goToPrevSlide = () => {
        if (swiperRef.current) {
            swiperRef.current.swiper.slidePrev();
        }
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
        <div className='our-ProductsonSale'>
            <div className="ProductsonSale-title">
                <h1>Produits en promotion</h1>
                <div className="hr"></div>
            </div>
            <Swiper
                ref={swiperRef}
                slidesPerView={7}
                spaceBetween={5}
                navigation={{
                    nextEl: nextButtonRef.current,
                    prevEl: prevButtonRef.current,
                }}
                pagination={{
                    clickable: true,
                }}
                modules={[Navigation]}
                onSwiper={(swiper) => setSwiperInstance(swiper)}
                autoplay={{
                    delay: 6000,
                    disableOnInteraction: false,
                }}
                breakpoints={{
                    0: {  // For small screens
                        slidesPerView: 2,
                    },
                    400: {  // For small screens
                        slidesPerView: 2.5,
                    },
                    500: {  // For small screens
                        slidesPerView: 2.5,
                    },
                    700: {  // For small screens
                        slidesPerView: 2.5,
                    },
                    900: {  // For large screens
                        slidesPerView: 5.5,
                    }
                }}
                loop={true}
                className="mySwiperzzz"
            >
                {ProductsonSale &&
                    ProductsonSale.map((product, key) =>
                        <SwiperSlide key={key}>
                            <div className="inner-ProductsonSale" key={key} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} ref={refProductItem}>
                                <div className="ProductsonSale-icons">
                                    <FontAwesomeIcon icon={cartloading && cartProductID === product.ProductID ? faCheckDouble : faCartPlus} className='icon' onClick={() => handleAddToCart(product)} />
                                    <FontAwesomeIcon icon={faEye} className='icon' onClick={(event) => handleProductClick(event, product)} />
                                    <FontAwesomeIcon icon={faHeart} className='icon' />
                                </div>
                                <div className="ProductsonSale-images">
                                    {product.ProductImages &&
                                        JSON.parse(product.ProductImages).slice(0, 1).map((image, index) =>
                                            <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} key={index} onClick={(event) => handleProductClick(event, product)} alt="photo" />

                                        )

                                    }
                                </div>
                                <div className='description'>
                                    {product.Description}
                                </div>
                                <div className='ProductsonSale-description'>
                                    <div className='content-prix'>
                                        <span className='prix'>
                                            {product.Price} $
                                        </span>
                                        <span className='Add-to-cart'>
                                            <FontAwesomeIcon icon={cartloading && cartProductID === product.ProductID ? faCheckDouble : faCartPlus} className='cart-icon' onClick={() => handleAddToCart(product)} />
                                        </span>
                                    </div>
                                </div>

                            </div>

                        </SwiperSlide>
                    )}

            </Swiper>
            <div ref={nextButtonRef} class="swipers-ProductsonSale-button-next" onClick={goToNextSlide}><FontAwesomeIcon icon={faCaretRight} className='swipersicon-ProductsonSale' /></div>
            <div ref={prevButtonRef} class="swipers-ProductsonSale-button-prev" onClick={goToPrevSlide}><FontAwesomeIcon icon={faCaretLeft} className='swipersicon-ProductsonSale' /></div>
            {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
        </div>
    );
}
