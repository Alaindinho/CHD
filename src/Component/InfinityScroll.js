import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { decryptData } from './Decryptdata';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartPlus, faCheckDouble, faEye, faHeart } from '@fortawesome/free-solid-svg-icons';
import '../Style/ScrollProduct.css';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartProvider';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import useSession from './UseSession';
import AlertMessage from './AlertMessage';

export default function InfinityScroll({ setProductDetail, setHideHeader2, cat }) {
    const [scrollProduct, setScrollProduct] = useState([]);
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const refProductItem = useRef(null);
    const [cartloading, setCartloading] = useState(false);
    const [cartProductID, setcartProductID] = useState();

    const [offset, setOffset] = useState(0);
    const limit = 8;
    const [loading, setLoading] = useState(true);
    const scrollContainerRef = useRef(null);
    const [hasMore, setHasMore] = useState(true);
    const loadingRef = useRef(false);               // Ce système empêche loadMoreProducts() d’être lancé plus d’une fois à la fois, même si handleScroll est déclenché rapidement en rafale pendant le scroll.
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

    const loadMoreProducts = () => {
        if (loadingRef.current || !hasMore) return;

        setLoading(true);
        loadingRef.current = true;

        setTimeout(() => {
            axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/SelectInfinityScrollProduct/?offset=${offset}&limit=${limit}&ID=${cat.id}&type=${cat.type}`, {
                withCredentials: true
            }).then(
                function (response) {
                    if (response.data.Status === 0) {
                        const decrypted = decryptData(response.data.Token);
                        if (decrypted) {
                            try {
                                const newProducts = JSON.parse(decrypted);
                                setScrollProduct(prev => [...prev, ...newProducts]);
                                setOffset(prev => prev + limit);

                                if (newProducts.length < limit) {
                                    setHasMore(false); // moins que prévu => fin des données
                                }

                            } catch (e) {
                                console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                            }
                        } else {
                            console.error("Erreur lors du déchiffrement");
                        }
                    } else if (response.data.Status === 1) {
                        setHasMore(false);
                    }
                }).catch(error => {
                    console.error("Erreur chargement:", error);
                    setHasMore(false);
                }).finally(() => {
                    setLoading(false);
                    loadingRef.current = false;
                });
        }, 3000);

    };

    useEffect(() => {
        loadMoreProducts();
    }, []);


    // scrollLeft : position du scroll horizontal actuel (en pixels).

    // clientWidth : largeur visible du conteneur.

    // scrollWidth : largeur totale de tout le contenu scrollable.

    // 👉 Interprétation :

    // Si ce que tu as scrollé (scrollLeft) + ce que tu vois (clientWidth) est presque égal à la largeur totale (scrollWidth)...
    // alors tu es arrivé à la fin du scroll horizontal, donc on peut appeler loadMoreProducts() pour charger les produits suivants.

    // Le - 50 permet juste de déclencher un peu avant d’être pile à la fin (petit buffer).

    useEffect(() => {
        const handleScroll = () => {
            const container = scrollContainerRef.current;
            if (!container) return;

            if (container.scrollLeft + container.clientWidth >= container.scrollWidth - 50 && hasMore) {
                loadMoreProducts();
            }
        };

        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', handleScroll);
        }

        return () => {
            if (container) {
                container.removeEventListener('scroll', handleScroll);
            }
        };
    }, [offset]);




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
        <div className='our-ScrollProduct'>
            <div className="ScrollProduct-title">
                <h1>{cat.nom}</h1>
                <div className="hr"></div>
            </div>
            <div className='ScrollProduct-content' ref={scrollContainerRef}>
                {
                    scrollProduct.map((product, key) => (
                        <div className="inner-ScrollProduct" key={key} ref={refProductItem}>
                            <div className="ScrollProduct-icons">
                                <FontAwesomeIcon icon={cartloading && cartProductID === product.ProductID ? faCheckDouble : faCartPlus} className='icon' onClick={() => handleAddToCart(product)} />
                                <FontAwesomeIcon icon={faEye} className='icon' onClick={(event) => handleProductClick(event, product)} />
                                <FontAwesomeIcon icon={faHeart} className='icon' />
                            </div>
                            <div className="ScrollProduct-images">
                                {product.ProductImages &&
                                    JSON.parse(product.ProductImages).slice(0, 1).map((image, index) =>
                                        <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} key={index} onClick={(event) => handleProductClick(event, product)} alt="photo" />

                                    )

                                }
                            </div>
                            <div className='ScrollProduct-description'>
                                <div className='description'>
                                    {product.Description}
                                </div>

                                <div className='content-prix'>
                                    <span className='prix'>
                                        {product.Price} $
                                    </span>
                                    <span className='Add-to-cart'>
                                        <FontAwesomeIcon icon={cartloading && cartProductID === product.ProductID ? faCheckDouble : faCartPlus} className='cart-icon' onClick={() => handleAddToCart(product)} />
                                    </span>
                                </div>
                            </div>
                             {ShowAlertMessage && <AlertMessage  closeModalAlertMessage={() => setShowAlertMessage(false)}/>}
                        </div>
                    )) }

                {/* 🧱 Skeleton seulement à la fin si on charge plus */}
                {loading && hasMore && (
                    Array.from({ length: limit }).map((_, index) => (
                        <div className="inner-ScrollProduct" key={`skeleton-${index}`}>
                            <div className="ScrollProduct-images">
                                <Skeleton height={210} borderRadius={20} />
                                {/* <Skeleton className="skeleton-image" /> */}
                            </div>
                            <div className='ScrollProduct-description'>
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
                )}
            </div>


        </div>
    );
}
