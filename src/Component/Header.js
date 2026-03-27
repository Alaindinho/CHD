import React from "react";
import { faAngleDown, faHouse, faShoppingCart, faTimes, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import logo from '../Assetes/logo.png';

import '../Style/Header.css';
import axios from "axios";
import { decryptData } from "./Decryptdata";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartProvider";
import useLogout from "./BackOffice/Logout";
import { ArrowLeft, ChevronRight, Grip, SearchIcon, X } from "lucide-react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import SearchComponent from "./SearchComponent";
import AlertMessage from "./AlertMessage";
import useSession from "./UseSession";

function Header({ productItems, setProductItems, conditionItem, setQuerySearch, hideHeader2, setHideHeader2, setProductDetail, setRegister }) {

    const [Categories, setCategories] = useState([]);
    const [Subcategorie, setSubcategorie] = useState([]);
    const [CategorieName, setCategorieName] = useState();
    const [showprofilmenu, setshowprofilmenu] = useState(false);
    const [showhomemenu, setshowhomemenu] = useState(false);
    const [loading, setLoading] = useState(true);
    const [loading1, setLoading1] = useState(false);
    const homeMenuRef = useRef(null);
    const profilMenuRef = useRef(null);
    const MenuCategorieRef = useRef(null);
    const [query1, setquery1] = useState();
    const [IsMenuFocus, setIsMenuFocus] = useState(0);
    const [scrollY, setScrollY] = useState(0);
    const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 1300);
    const [IsBackOfficeUser, setIsBackOfficeUser] = useState(false);
    const [IsSessionActive, setIsSessionActive] = useState(false);
    const [IsMenuOpen, setIsMenuOpen] = useState(false);
    const [IsModalOpen, setIsModalOpen] = useState(false);
    const [ShowSubcat, setShowSubcat] = useState(false);
    const header1Ref = useRef(null);
    const navigate = useNavigate();
    const sourceRef = useRef("header");

    const header1Height = isSmallScreen ? 80 : 110;
    const bannerHeight = 200;
    const { cartItems } = useCart();
    const customerSession = localStorage.getItem('customer');
    const CartProductCount = cartItems.length;
    const { handleLogout } = useLogout();
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);



    const getBackOfficeAccess = (value) => {
        axios.post(`http://localhost:80/CecilehorizonDigitAPI/config/checkIsBackOfficeUser/${value}`, {
            withCredentials: true
        }).then(
            function (Response) {
                if (Response.data.Status === 0) {
                    setIsBackOfficeUser(true);

                } else {
                    setIsBackOfficeUser(false);
                }
            }).catch(function (error) {
                console.log("Erreur lors de l'appel à l'API :", error);
            });
    }

    React.useEffect(() => {
        if (customerSession) {
            setIsSessionActive(true);
            const customerSession1 = JSON.parse(customerSession);
            const SessionCustomerID = customerSession1.CustomerID;

            getBackOfficeAccess(SessionCustomerID);
        } else {
            setIsSessionActive(false);
        }
    }, []);




    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);

        };
        const handleResize = () => {
            setIsSmallScreen(window.innerWidth <= 1300);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };


    }, []);


    const header1Style = {
        top: scrollY > bannerHeight ? Math.max(-header1Height, bannerHeight - scrollY) + 'px' : '0px',
        transition: 'top 0.3s ease-in-out'
    };

    const header2BaseOffset = isSmallScreen ? 80 : 110; // La position de départ souhaitée pour header2
    const header2Style = {
        top: scrollY > bannerHeight
            ? Math.max(header2BaseOffset - (scrollY - bannerHeight), 0) + 'px'
            : header2BaseOffset + 'px',
        transition: 'top 0.3s ease-in-out'
    };

    useEffect(() => {
        if (homeMenuRef.current) {
            const homeIconWidth = homeMenuRef.current.offsetWidth;
            homeMenuRef.current.style.setProperty('--pointer-left', `${homeIconWidth / 2 + homeIconWidth / 4}px`);
        }

        if (profilMenuRef.current) {
            const profilIconWidth = profilMenuRef.current.offsetWidth;
            profilMenuRef.current.style.setProperty('--pointer-left', `${profilIconWidth / 2 + profilIconWidth / 4}px`);
        }

    }, [showhomemenu, showprofilmenu]);

    const handleClickOutside = (event) => {//verifier si le clic ne s'est pas fait sur le menu && !menuRef.current.contains(event.target)  
        if (homeMenuRef.current && !homeMenuRef.current.contains(event.target)) {

            setshowhomemenu(false);
        }
    };

    const handleClickOutsidep = (event) => {//verifier si le clic ne s'est pas fait sur le menu && !menuRef.current.contains(event.target)  
        if (profilMenuRef.current && !profilMenuRef.current.contains(event.target)) {

            setshowprofilmenu(false);
        }
    };

    const handleMenuClickOutside = (event) => {

        if (MenuCategorieRef.current && !MenuCategorieRef.current.contains(event.target) && !event.target.closest(".openCategorie") && !event.target.closest(".menugrip") && !event.target.closest(".menus") && !event.target.closest(".closeCategorie")) {
            handleClose();
        }
    }

    React.useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('mousedown', handleClickOutsidep);
        document.addEventListener('mousedown', handleMenuClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('mousedown', handleClickOutsidep);
            document.removeEventListener('mousedown', handleMenuClickOutside);
        };
    }, []);


    //afficher ou cacher la list des menu home et profil
    const handlehome = () => {
        setshowhomemenu(!showhomemenu);
        setshowprofilmenu(false);
    }
    const handleOpenMenu = () => {
        GetCategorieData();
        setIsMenuOpen(true);
        setIsModalOpen(true);
        // setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 3000);
    }

    const handleprofil = () => {
        setshowprofilmenu(!showprofilmenu);
        setshowhomemenu(false);
    }

    const handlemenufocus = (Categorie) => {
        const CategorieID = Categorie.CategorieID;
        setCategorieName(Categorie.CategorieName);
        GetSubCategorieData(Categorie);
        setIsMenuFocus(CategorieID);
    }



    //-------Catégorie Datas--------------------------

    const GetCategorieData = () => {
        axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getCategorieData', {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setCategories(token);
                            // setLoading(false);
                            // setquery([]);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else {
                    console.log("No Data :", Response.data);
                }
            });

    }


    //-------SousCatégorie Datas--------------------------

    const GetSubCategorieData = (Categorie) => {
        const CategorieID = Categorie.CategorieID;

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getSubCategorieData/${CategorieID}`, {
            withCredentials: true
        }).then(
            function (Response) {

                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;

                    const decrypted = decryptData(encryptedDatas);
                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);

                            if (token.length > 0) {
                                setShowSubcat(true);
                                setLoading1(true);
                                setSubcategorie(token);
                                setTimeout(() => {
                                    setLoading1(false);
                                }, 3000);


                            }
                            // setquery([]);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {

                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {

                    setIsMenuOpen(false);
                    console.log("No Subcategorie Data :", Response.data);
                    const type = "Category";
                    setQuerySearch(Categorie.CategorieName);
                    GetProductByCategorie(CategorieID, type);
                    setquery1(CategorieID);
                    setShowSubcat(false);
                    setIsModalOpen(false);
                }
            });
    }

    //-------Get Products Datas by Categorie--------------------------

    const GetProductByCategorie = (value, type) => {

        axios.get(`http://localhost:80/CecilehorizonDigitAPI/config/getProductByCategorie/${value}/${type}`, {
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
                            setIsModalOpen(false);
                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {

                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    setIsModalOpen(false);
                    setProductItems([]);
                    console.log("No Data1 :", Response.data);
                }
            });
    }


    const handleCartClick = () => {

        if (!isSessionActive) {
            setShowAlertMessage(true);
        } else {
            if (typeof (setProductItems) === 'function') {
                setProductItems(null);
            }
            navigate("/CartPage");
        }


    };

    const handleLogoHomeClick = () => {
        console.log('typeof (setProductItems)=', typeof (setProductItems));


        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Home");
    };

    const handleRegisterClick = () => {
        setRegister(false);

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Register");
    };

    const handleLoginClick = () => {

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/Login");
    };

    const handleSubCategoryClick = (Subcategory) => {

        setShowSubcat(false);
        setIsMenuOpen(false);
        const SubcategorieID = Subcategory.SubcategorieID;
        setQuerySearch(Subcategory.SubcategorieName);
        const type = "SubCategory";
        GetProductByCategorie(SubcategorieID, type);
        setquery1(SubcategorieID);

    };


    const handleContactUsClick = () => {

        if (typeof (setProductItems) === 'function') {
            setProductItems(null);
        }
        navigate("/ValidationStore");
    };
    const handleProfilClick = () => {
        navigate("/ProfilUserInfo");

    };

    const handleAccountClick = () => {

        navigate("/ProfilAccountInfo");
    };

    const handleFAQClic = () => {
        if (productItems) {
            setProductItems(null);
        } else {
            navigate("/FAQ");
        }

    };

    useEffect(() => {
        document.body.classList.remove('no-scroll');
        if (IsMenuOpen || ShowSubcat) {
            document.body.classList.add('no-scroll');
        } else {
            document.body.classList.remove('no-scroll');
        }
        return () => {
            document.body.classList.remove("no-scroll"); // Nettoyage si le composant est démonté
        };

    }, [IsMenuOpen, ShowSubcat]);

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


    const handleClose = () => {
        setIsMenuOpen(false);
        setShowSubcat(false);

        setTimeout(() => {
            setIsModalOpen(false);
        }, 300);//500
    };

    useEffect(() => {
        console.log('IsModalOpen:', IsModalOpen);

    }, [IsModalOpen]);



    return (
        <div className="content-header">
            <div className="header1" ref={header1Ref} style={header1Style}>
                <div className="ContentMenuBarLogo">
                    {!hideHeader2 && <div className="menu-bar-categorie" >

                        {!IsMenuOpen ?
                            <span onClick={handleOpenMenu} className="openCategorie">
                                <Grip />
                            </span>
                            : <span onClick={handleClose} className="closeCategorie">
                                <X />
                            </span>
                        }
                    </div>}
                    <div className="logo" onClick={handleLogoHomeClick}>
                        <img src={logo} alt="" />
                        <div class="logo-container">
                            <h1 id="page-logo">Cecile HORIRON</h1>
                        </div>
                    </div>
                </div>


                {/* <div id="container">
                    <div id="flip">
                        <div><div>Commence avec ton entourage</div></div>
                        <div><div>Ouvre ta boutique</div></div>
                        <div><div>créer un compte</div></div>
                    </div>
                </div> */}


                <div className="myicons">
                    <div className="home-icon" onClick={handlehome} ref={homeMenuRef}>
                        <FontAwesomeIcon icon={faHouse} className="header-icon"></FontAwesomeIcon>
                        <FontAwesomeIcon icon={faAngleDown} className="header-icon"></FontAwesomeIcon>
                        {showhomemenu &&
                            <ul className="list" style={{ top: homeMenuRef.current.offsetHeight + 3 }}>
                                <li>A propos de nous</li>
                                <li onClick={handleContactUsClick}>Contactez-nous</li>
                                {/* <li>Aide</li> */}
                                <li onClick={handleFAQClic}>FAQ</li>
                            </ul>
                        }

                    </div>
                    <div className={IsSessionActive ? "profil-icon" : "profil-icon2"} onClick={handleprofil} ref={profilMenuRef}>
                        <FontAwesomeIcon icon={faUser} className="header-icon"></FontAwesomeIcon>

                        <FontAwesomeIcon icon={faAngleDown} className="header-icon"></FontAwesomeIcon>

                        {showprofilmenu &&
                            <ul className="list" style={{ top: profilMenuRef.current.offsetHeight + 3 }}>

                                {IsBackOfficeUser && <Link to="/BackOfficeHome"><li>Paramètre Général</li></Link>}

                                {!IsSessionActive ?
                                    <span className="hideLoginbloc">
                                        <li onClick={handleRegisterClick}>S'inscrire</li>
                                        <li onClick={handleLoginClick}>Connexion</li>
                                    </span>
                                    :
                                    <span>
                                        <li onClick={handleProfilClick}>Profil</li>
                                        <li onClick={handleAccountClick}>Compte</li>
                                        <li className="deconnexion" onClick={() => handleLogout()}>Deconnexion</li>
                                    </span>
                                }
                            </ul>
                        }

                    </div>

                    <div className="cart-icon" onClick={handleCartClick}>
                        <FontAwesomeIcon icon={faShoppingCart}></FontAwesomeIcon>
                        <span className="cart-count">{CartProductCount}</span>
                    </div>
                    {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}


                    {!IsSessionActive ?

                        <div className="Btn_boutonsignUp-signIn">
                            <Link to="/Register"><button className="signUp">S'inscrire</button></Link>
                            <Link to="/Login"> <button className="signIn">se connecter</button></Link>
                        </div> :
                        <div className="Btn_boutonsignUp-signIn">
                            <button className="btn_Deconnexion" onClick={() => handleLogout()}>Deconnexion</button>
                        </div>
                    }


                </div>

            </div>
            {
                !hideHeader2 &&
                <div className="header22" style={header2Style}>
                    <div className="header2" style={header2Style}>
                        <div className="categorie" >
                            {!IsMenuOpen ?
                                <span onClick={handleOpenMenu} className="menugrip">
                                    <Grip size={25} />
                                    <span>
                                        Catégoriés
                                    </span>
                                </span>
                                : <span onClick={handleClose} className="closeCategorie">
                                    <FontAwesomeIcon icon={faTimes}></FontAwesomeIcon>
                                    <span>
                                        Fermer
                                    </span>
                                </span>
                            }

                        </div>
                        <div className='input-search-contents' >
                            <SearchComponent
                                setquery1={setquery1}
                                setQuerySearch={setQuerySearch}
                                setProductItems={setProductItems}
                                setHideHeader2={setHideHeader2}
                                setCategories={setCategories}
                                sourceRef={sourceRef.current}
                                setProductDetail={setProductDetail}
                            />
                        </div>

                        {/* <div className="Contacts">
                            <div class="dropping-texts">
                                <div>alainkouam357@gmail.com</div>
                                <div>+237 655 355 485</div>
                                <div>+237 650 911 819</div>
                                <div>24H/24! 7j/7!</div>
                            </div>
                        </div> */}
                    </div>
                    <div className={IsModalOpen && "modal-overlaycategorieListProduct"}>
                        <div className={`categorieListProduct ${IsMenuOpen ? "categorieListProduct" : "categorieListProductclose"}`} ref={MenuCategorieRef}>
                            {/* <div className={`categorieListProduct ${closing ? "categorieListProduct-exit" : IsMenuOpen ? "categorieListProduct" : "categorieListProductclose"}`} ref={MenuCategorieRef}> */}

                            {loading ? (
                                <div className="categorieHeader">
                                    <div className="skeletonWrapper">
                                        <Skeleton width={200} height={40} animation="wave" baseColor="#e0e0e0" highlightColor="#f5f5f5" />
                                    </div>
                                </div>
                            ) : (
                                <div className="categorieHeader">categories</div>
                            )}


                            <ul>
                                {Categories.length > 0 &&
                                    loading ?
                                    Array.from(new Array(Categories.length)).map((_, index) => (
                                        <li key={index} className="skeleton-item">
                                            <Skeleton height={50} width="100%" />
                                        </li>
                                    )) :
                                    Categories.map((Categorie) => (
                                        <li
                                            key={Categorie.CategorieID}
                                            className={`menus ${IsMenuFocus === Categorie.CategorieID ? "menufocus" : "menus"}`}
                                            onClick={() => handlemenufocus(Categorie)}
                                        >
                                            <span>{Categorie.CategorieName}</span> <span><ChevronRight size={10} /></span>
                                        </li>
                                    ))
                                }
                            </ul>


                        </div>
                        <div className={` ${ShowSubcat ? "SubcategorieListProduct" : "SubcategorieListProducts"}`} ref={MenuCategorieRef}>
                            {!loading1 ?
                                <div className="subcategogieHeader">
                                    <span onClick={() => setShowSubcat(false)} className="subcategoriegoback">
                                        <ArrowLeft size={20} />
                                    </span>
                                    <span className="categorieofsub">{CategorieName}</span>
                                </div>
                                :
                                <div className="subcategogieHeader">
                                    <div className="subSkeletonWrapper">
                                        <Skeleton width="100%" height={40} animation="wave" baseColor="#e0e0e0" highlightColor="#f5f5f5" />
                                    </div>
                                </div>
                            }
                            <ul>
                                {!loading1 ?
                                    Subcategorie.map((Subcategory) => (
                                        <li
                                            key={Subcategory.SubcategorieID}
                                            className={`menus ${IsMenuFocus === Subcategory.SubcategorieID ? "menufocus" : "menus"}`}
                                            onClick={() => handleSubCategoryClick(Subcategory)}
                                        >
                                            <span>
                                                {Subcategory.SubcategorieName}
                                            </span>
                                            <span>
                                                <ChevronRight size={10} />
                                            </span>
                                        </li>
                                    )) :
                                    Array.from(new Array(Subcategorie.length)).map((_, index) =>
                                        <li key={index} className="subSkeleton-item">
                                            <Skeleton height={50} width="100%" />
                                        </li>
                                    )}
                            </ul>
                        </div>

                    </div>

                    {/* <!-- Étiquette suspendue --> */}
                    {/* Wrapper relatif pour le badge */}
                    <div className="badge-wrapper" >
                        <div className="menu-badge" >
                            <span className="pin"></span>
                            <h1 className="neon-text">-WE ARE OPEN-</h1>
                        </div>
                    </div>

                </div >
            }

        </div >
    )
}
export default Header;



