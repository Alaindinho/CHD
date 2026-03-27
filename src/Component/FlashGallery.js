import React, { useEffect, useRef, useState } from 'react';
import '../Style/FlashGallery.css';
import { decryptData } from './Decryptdata';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FlashGallery = ({ setProductDetail, setHideHeader2 }) => {
    const products = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        name: `Produit ${i + 1}`,
        image: 'https://via.placeholder.com/150',
    }));

    const [ProductsGallery, setProductsGallery] = useState([]);
    const [startIndex, setStartIndex] = useState(0);
    const refProductItem = useRef(null);
    const navigate = useNavigate();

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
                            setProductsGallery(token);

                        } catch (e) {
                            console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
                        }
                    } else {
                        console.error("Erreur lors du déchiffrement");
                    }

                } else if (Response.data.Status === 1) {
                    console.log("No Data :", Response.data);
                    setProductsGallery([]);
                }
            });


    };


    useEffect(() => {
        handleSelectAllProduct();
        console.log('ProductsGallery:', ProductsGallery);
    }, []);
    
    // Fonction pour découper les groupes de 4 produits chacun
    const getProductGroups = () => {
        let groupA = [];
        let groupB = [];

        for (let i = 0; i < 4; i++) {
            let indexA = (startIndex + i) % ProductsGallery.length;
            groupA.push(ProductsGallery[indexA]);
        }

        for (let i = 4; i < 8; i++) {
            let indexB = (startIndex + i) % ProductsGallery.length;
            groupB.push(ProductsGallery[indexB]);
        }

        return [groupA, groupB];
    };

    // ⏱️ Défilement automatique
    useEffect(() => {
        // console.log('groupA:', groupA, 'groupB:', groupB);
        const interval = setInterval(() => {
            setStartIndex((prevIndex) => (prevIndex + 8) % ProductsGallery.length);
        }, 10000); 

        // Nettoyage quand le composant se démonte
        return () => clearInterval(interval);
    }, [ProductsGallery.length]);

    let groupA = [], groupB = [];

    if (ProductsGallery.length >= 8) {
        [groupA, groupB] = getProductGroups();
    }


    const handleProductClick = (Product) => {
        setHideHeader2(true);
        if (refProductItem) {
            if (typeof (setProductDetail) === 'function') {
                setProductDetail(Product);
            }
            navigate("/ProductSheet");
        }
    }

    return (
        <div className="product-slider">
            <div className="product-group group-a">
                {groupA.map((product) => (
                    <div key={product.ProductID} className="product-card">
                        {product.ProductImages &&
                            JSON.parse(product.ProductImages).slice(0, 1).map((image, index) =>
                                <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} key={index} onClick={() => handleProductClick(product)} alt="photo" ref={refProductItem} />

                            )

                        }
                        <span className='price'>{product.Price} $</span>
                    </div>
                ))}
            </div>

            <div className="product-group group-b">
                {groupB.map((product) => (
                    <div key={product.ProductID} className="product-card">
                        {product.ProductImages &&
                            JSON.parse(product.ProductImages).slice(0, 1).map((image, index) =>
                                <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} key={index} onClick={() => handleProductClick(product)} alt="photo" ref={refProductItem} />

                            )

                        }
                        <span className='price'>{product.Price} $</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FlashGallery;
