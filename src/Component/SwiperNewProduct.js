import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Scrollbar } from 'swiper/modules';
import SwiperCore from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

import '../Style/SwiperNewProduct.css';
import axios from 'axios';
import { decryptData } from './Decryptdata';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faCaretLeft, faCaretRight, faCheckDouble, faEye, faHeart } from '@fortawesome/free-solid-svg-icons';
import { faCartPlus } from '@fortawesome/free-solid-svg-icons/faCartPlus';
import { useCart } from './CartProvider';
import { useNavigate } from 'react-router-dom';
import { UseSelectAllProduct } from './UseSelectAllProduct';
import ButtonLoader1 from './BackOffice/ButtonLoader1';
import AlertMessage from './AlertMessage';
import useSession from './UseSession';



function SwiperNewProduct({ setProductDetail, setHideHeader2, setProductItems, setQuerySearch }) {
    const [newProductItems, setNewProductItems] = useState([]);
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [loading, setloading] = useState(false);
    const [cartloading, setCartloading] = useState(false);
    // const [isSessionActive, setIsSessionActive] = useState(false);
    const [productID, setProductID] = useState();
    const [cartProductID, setcartProductID] = useState();
    // const [SlidesPerView, setSlidesPerView] = useState(5);
    SwiperCore.use([Navigation, Autoplay]);
    const swiperRef = useRef(null);
    const nextButtonRef = useRef(null);
    const prevButtonRef = useRef(null);
    const refProductItem = useRef(null);
    const { addToCart } = useCart();
    const navigate = useNavigate();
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

    const selectAllProduct = UseSelectAllProduct();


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
                            setNewProductItems(token);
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
                    setNewProductItems([]);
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

    // Fonction pour ouvrir la visionneuse
    const handleProductClick = (event, Product) => {
        setHideHeader2(true);
        if (refProductItem && !event.target.closest("icon") && !event.target.closest("see-more")) {
            if (typeof (setProductDetail) === 'function') {
                setProductDetail(Product);
            }
            navigate("/ProductSheet");
        }

    };

    const handleSeeMore = (ProductID) => {
        setProductID(ProductID);
        selectAllProduct(setQuerySearch, setProductItems, setloading);
    };

    const styles = {
        button: {
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            backgroundColor: '#4CAF50',
            border: 'none',
            color: 'white',
            padding: '10px 20px',
            fontSize: '16px',
            borderRadius: '8px',
            cursor: 'pointer',
        },
        gif: {
            width: '30px',
            height: '30px',
        },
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
        <div className='ourNewProduct'>
            <div className="new-product">
                <h1>Nouveautés</h1>
                <div className="hr"></div>
            </div>
            <Swiper
                // install Swiper modules
                modules={[Navigation, Scrollbar, EffectFade]}
                spaceBetween={10}
                loop={true}
                // slidesPerView={SlidesPerView}
                navigation={{
                    nextEl: nextButtonRef.current,
                    prevEl: prevButtonRef.current,
                }}
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                onSwiper={(swiper) => setSwiperInstance(swiper)}
                // onSlideChange={() => console.log('slide change')}
                breakpoints={{
                    0: {  // For small screens
                        slidesPerView: 1,
                    },
                    900: {  // For large screens
                        slidesPerView: 6,
                    },
                    // 1000: {  // For small screens
                    //     slidesPerView: 5,
                    // }
                }}
                className="SwiperNewProduct"
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                speed={3000} // Durée de la transition en millisecondes
            >
                {newProductItems.map((Product, key) =>
                    <SwiperSlide key={key} ref={refProductItem}>
                        <div className='content-new-product' onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} >
                            <div className="feature-icons">
                                <FontAwesomeIcon icon={cartloading && cartProductID === Product.ProductID ? faCheckDouble : faCartPlus} className='icon' onClick={() => handleAddToCart(Product)} />
                                <FontAwesomeIcon icon={faEye} className='icon' onClick={(event) => handleProductClick(event, Product)} />
                                <FontAwesomeIcon icon={faHeart} className='icon' />
                            </div>
                            {Product.ProductImages &&
                                JSON.parse(Product.ProductImages).slice(0, 1).map((image) =>
                                    <div className="main-product-swiper">
                                        <img
                                            src={`http://localhost:80/CecilehorizonDigitAPI/config/${image}`}
                                            alt=""
                                            onClick={(event) => handleProductClick(event, Product)}
                                        />

                                        <FontAwesomeIcon className='cart-icon' onClick={() => handleAddToCart(Product)} icon={cartloading && cartProductID === Product.ProductID ? faCheckDouble : faCartPlus} />


                                    </div>
                                )
                            }
                            <div className='Product-description'>
                                <div className='description'>
                                    {Product.Description}
                                </div>

                                <div className='content-prix'>
                                    <span className='prix'>
                                        {Product.Price} $
                                    </span>
                                    <span className='see-more' onClick={() => handleSeeMore(Product.ProductID)}>
                                        {loading && productID === Product.ProductID ? (<span className="btnloading"><ButtonLoader1 /></span>) : <span className='more'> Plus <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span>}
                                    </span>
                                </div>

                            </div>
                        </div>

                    </SwiperSlide>
                )}
            </Swiper>
            <div ref={nextButtonRef} class="swipers-newproduct-button-next" onClick={goToNextSlide}><FontAwesomeIcon icon={faCaretRight} className='swipersicon-newproduct' /></div>
            <div ref={prevButtonRef} class="swipers-newproduct-button-prev" onClick={goToPrevSlide}><FontAwesomeIcon icon={faCaretLeft} className='swipersicon-newproduct' /></div>
            {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
        </div>
    );
}

export default SwiperNewProduct;

