import React, { useEffect, useRef, useState } from "react";
import "../Style/ProductResult.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus, faEye, faHeart } from "@fortawesome/free-solid-svg-icons";
import { useCart } from "./CartProvider";
import { AlignRight, ChevronDown, ListFilter, Minus, Plus } from "lucide-react";
import ButtonLoader from "./BackOffice/ButtonLoader";
import { Link, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import useSession from "./UseSession";
import AlertMessage from "./AlertMessage";




export default function ProductResult({ setConditionItem, setProductItems, productItems, source, querySearch, setProductDetail, setHideHeader2 }) {

    const [DataVisible, setDataVisible] = useState(8);
    const [Minprice, setMinprice] = useState(100);
    const [Maxprice, setMaxprice] = useState(100000);
    const [Showfilter, setShowfilter] = useState(true);
    const [loading, setloading] = useState(false);
    const [showSkeleton, setShowSkeleton] = useState(true);
    const [showfilterForm, setshowfilterForm] = useState(false);
    const navigate = useNavigate();
    const filterMenuRef = useRef();
    const refProductItem = useRef(null);
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);

    const { addToCart } = useCart();



    useEffect(() => {

        window.scrollTo(0, 0);
        setShowSkeleton(true);
        // On simule un délai de chargement
        const timer = setTimeout(() => {
            setShowSkeleton(false);
        }, 3000); // 2 secondes (tu peux ajuster)

        return () => clearTimeout(timer);
    }, [productItems]);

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

    const handleOnsubmit = (e) => {
        e.preventDefault();
        const updatedInput = {
            minPrice: Minprice || "",
            maxPrice: Maxprice || "",
        };

        // Exemple de filtre
        const filteredProducts = productItems.filter(item => {
            return item.Price >= updatedInput.minPrice && item.Price <= updatedInput.maxPrice;
        });
        setProductItems(filteredProducts);
        setConditionItem(updatedInput);
        setshowfilterForm(false);


    }
    // const handleOnsubmit = (e) => {
    //     e.preventDefault();
    //     const updatedInput = {
    //         minPrice: Minprice || "",
    //         maxPrice: Maxprice || "",
    //     };

    //     setProductItems([]);
    //     if (source && source === "home") {
    //         navigate("/Home");
    //     }

    //     if (source && source === "CartPage") {
    //         navigate("/CartPage");
    //     }
    //     setConditionItem(updatedInput);
    //     setshowfilterForm(false);

    // }

    const handleOnchange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        // setConditionItem(prev=>({...prev, [name]:value}));

        if (name === "minPrice") {
            setMinprice(value);

        }
        if (name === "maxPrice") {
            setMaxprice(value);
        }
    }


    const handlefilterFormClick = () => {
        setshowfilterForm(!showfilterForm);
    }

    const handleMenuClickOutside = (event) => {

        if (filterMenuRef.current && !filterMenuRef.current.contains(event.target) && !event.target.closest(".AlignRight") && !event.target.closest(".formfilter")) {
            setshowfilterForm(false);
        }
    }


    React.useEffect(() => {
        document.addEventListener('mousedown', handleMenuClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleMenuClickOutside);
        };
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

    };

    // useEffect(() => {
    //     console.log("ProductResult - productItems a changé :", productItems);

    // }, [productItems]);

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
            <div class="sidebar">
                <span className="title">FILTRER</span>
                <span>
                    <span className="option" onClick={() => setShowfilter(prev => !prev)}>
                        <span>Prix($)</span>
                        <span><ChevronDown /></span>
                    </span>

                    {Showfilter &&
                        <form onSubmit={handleOnsubmit}>
                            <span className="inputfilter">
                                <span className="minPrice">
                                    <label>Prix Min</label>
                                    <input type="number" value={Minprice} name="minPrice" onChange={handleOnchange} />
                                </span>
                                <span className="tiret"><Minus size={20} /></span>
                                <span className="maxPrice">
                                    <label>Prix Max</label>
                                    <input type="number" value={Maxprice} name="maxPrice" onChange={handleOnchange} />
                                </span>
                                <span className="button">
                                    <button>GO</button>
                                </span>
                            </span>
                        </form>
                    }
                </span>

            </div>

            <div className="products">

                <div className="filter-bar">
                    <span className="resultCount">
                        <span className="searchCount">{productItems.length}</span>
                        <span>Resultats trouvés</span>
                    </span>
                    <span>
                        <div className="flterProduct">
                            <label htmlFor="filter">
                                <span className="Filterlabel">Filter</span>
                                <ListFilter color="gray" size={20} />
                            </label>
                            <select id="filter" name="filter">
                                <option value=''>--select--</option>
                                <option value='All'>Tous</option>
                                <option value='NoPublish'>Non Public</option>
                                <option value='Publish'>Publiés</option>
                            </select>
                        </div>
                    </span>
                    <span className="AlignRight-icons">
                        <AlignRight onClick={handlefilterFormClick} ref={filterMenuRef} className="AlignRight" />
                        {showfilterForm &&
                            <div className="formfilter" style={{ top: filterMenuRef.current.offsetHeight + 5 }}>
                                <form onSubmit={handleOnsubmit}>
                                    <span className="inputfilter">
                                        <span className="minPrice">
                                            <label>Prix Min</label>
                                            <input type="number" value={Minprice} name="minPrice" onChange={handleOnchange} />
                                        </span>
                                        <span className="tiret"><Minus size={20} /></span>
                                        <span className="maxPrice">
                                            <label>Prix Max</label>
                                            <input type="number" value={Maxprice} name="maxPrice" onChange={handleOnchange} />
                                        </span>
                                        <span className="button">
                                            <button>GO</button>
                                        </span>
                                    </span>
                                </form>
                            </div>
                        }
                    </span>
                </div>
                <div className="filter-bar-querySearch"><span className="querySearch">"{querySearch}"</span></div>

                <div className="products-contener">

                    {(productItems.length > 0) ? (
                        (showSkeleton) ? (
                            Array.from({ length: productItems.length < DataVisible ? productItems.length : DataVisible }).map((_, index) => (
                                <div className="inner-Products" key={index}>
                                    <div className="Products-images">
                                        {/* <Skeleton height={250} borderRadius={20} /> */}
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
                                    <div className="Products-icons">
                                        <FontAwesomeIcon icon={faCartPlus} className='icon' onClick={() => handleAddToCart(productItem)} />
                                        <FontAwesomeIcon icon={faEye} className='icon' onClick={(event) => handleProductClick(event, productItem)} />
                                        <FontAwesomeIcon icon={faHeart} className='icon' />
                                    </div>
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
                                            speed={3000} // Durée de la transition en ms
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
                                    <div className='Products-description'>
                                        <div className='content-prix'>
                                            <span className='prix'>
                                                {productItem.Price} $
                                            </span>
                                            <span className='Add-to-cart'>
                                                <FontAwesomeIcon icon={faCartPlus} className='cart-icon' onClick={() => handleAddToCart(productItem)} />
                                            </span>
                                        </div>
                                    </div>
                                    {/* {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />} */}
                                </div>
                            )
                    )

                        : (
                            <div className="no-Product">
                                <div className="cartempty">
                                    <h1>
                                        Oups ! Aucun Produit retrouvé.
                                    </h1>
                                    <p> Découvrez d'autres produits.</p>
                                </div>
                            </div>
                        )}
                </div>
                {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
                {DataVisible < productItems.length &&
                    <div className="Btn_seemore_Content">
                        <button
                            disabled={loading}
                            style={{ cursor: loading ? "not-allowed" : "pointer" }}
                            className="Btn_seemore"
                            id="Btn_seemore"
                            onClick={handleSeemore}
                        >
                            <div className="btn-content">
                                <span className="btn-text">
                                    {!loading ? 'plus' : 'Chargement'}
                                </span>
                                <span className="btn-loader">{loading && <ButtonLoader />}</span>
                            </div>
                        </button>
                    </div>
                }



            </div>
        </div>
    );
}