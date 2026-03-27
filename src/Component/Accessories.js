import axios from "axios";
import "../Style/Accessories.css";
import { decryptData } from "./Decryptdata";
import { useEffect, useRef, useState } from "react";
import SwiperAccessories from "./SwiperAccessories";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import ButtonLoader1 from "./BackOffice/ButtonLoader1";
import { useNavigate } from "react-router-dom";
import { UseSelectAllProduct } from "./UseSelectAllProduct";

export default function Accessories({ setProductDetail, setHideHeader2, setQuerySearch, setProductItems }) {
    const [DataAccessoriesProduct, setDataAccessoriesProduct] = useState([]);
    const [DataVisible, setDataVisible] = useState(8);
    const [loading, setloading] = useState(false);
    const refProductItem = useRef(null);
    const navigate = useNavigate();
    const selectAllProduct = UseSelectAllProduct();

    const getAccessoriesProduct = () => {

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
                            setDataAccessoriesProduct(token);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    console.log("No Data :", Response.data);
                    setDataAccessoriesProduct([]);
                }
            });


    };


    useEffect(() => {
        getAccessoriesProduct();
    }, []);

    const handleProductClick = (event, Product) => {
        setHideHeader2(true);
        if (refProductItem && !event.target.closest(".Add-to-cart")) {
            if (typeof (setProductDetail) === 'function') {
                setProductDetail(Product);
            }
            navigate("/ProductSheet");
        }
    }

    const handleSeeMore = () => {
        selectAllProduct(setQuerySearch, setProductItems, setloading);
    };

    return (
        <div className="Accessories-content">

            <div className="AccessoriesProduct-title">
                <h1>Des produits haut de gamme pour ceux qui exigent l’excellence </h1>
                <h2>Accessoires de marque, qualité garantie</h2>
                {/* <div className="hr"></div> */}
            </div>
            <div className="Accessories">
                <div className="Swiper_Accessories">
                    <SwiperAccessories
                        setProductDetail={setProductDetail}
                        setHideHeader2={setHideHeader2}
                    />
                </div>
                <div className="Accessories_product_content">
                    <div className="Accessories_product">
                        {
                            DataAccessoriesProduct.slice(0, DataVisible).map((AccessoriesProduct, key) =>

                                <div className="inner-Accessories_product" key={key} ref={refProductItem}>
                                    <div className="Accessories_product-image">

                                        {AccessoriesProduct.ProductImages &&
                                            JSON.parse(AccessoriesProduct.ProductImages).slice(0, 1).map((image, index) =>
                                                <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} key={index} onClick={(event) => handleProductClick(event, AccessoriesProduct)} alt="photo" />

                                            )

                                        }
                                    </div>
                                    <div className='AccessoriesProduct-description'>
                                        <div className='description'>
                                            {AccessoriesProduct.Description}
                                        </div>

                                        <div className='Accessories-content-prix'>
                                            {AccessoriesProduct.Price} $
                                        </div>
                                    </div>
                                </div>)
                        }

                    </div>
                    <div className='btn-more'>
                        <button onClick={handleSeeMore}>{!loading ? <span> Voir plus <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span> : <span className="btnloading"><ButtonLoader1 /></span>}</button>
                    </div>
                </div>

            </div>

        </div>

    )
}