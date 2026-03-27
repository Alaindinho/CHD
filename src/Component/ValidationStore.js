import SearchComponent from "./SearchComponent";
import '../Style/ValidationStore.css';
import React, { useEffect, useRef, useState } from "react";
import ContentValiationProduct from "./ContentValiationProduct";
import useLocalStorage from "./Hook/UseLocalStorage";

export default function ValidationStore({ setProductDetail, setHideHeader2 }) {
    const [Categories, setCategories] = useState([]);
    const [query1, setquery1] = useState();
    const [QuerySearch, setQuerySearch] = useState();
    const [productItems, setProductItems] = useState([]);
    const sourceRef = useRef("ValidationStore");
    const [isCardProvider, setIsCardProvider] = useLocalStorage("isCardProvider", false);



    return (
        <div className="ValidationStore">

            <div className="searchProduct-content">
                <h1>valider l'achat d'un produit</h1>
                <span>Le produit doit coûter au moins 46 $</span>
            </div>
            <div className="ValidationStore-search">
                {isCardProvider === false &&
                    <div className="content-search-input">
                        <SearchComponent
                            setquery1={setquery1}
                            setQuerySearch={setQuerySearch}
                            setProductItems={setProductItems}
                            setCategories={setCategories}
                            sourceRef={sourceRef.current}
                        />
                    </div>}
                <div className="content-search-product">
                    <ContentValiationProduct
                        query1={query1}
                        setquery1={setquery1}
                        productItems={productItems}
                        setProductItems={setProductItems}
                        setProductDetail={setProductDetail}
                        setHideHeader2={setHideHeader2}
                    />
                </div>


            </div>
        </div>
    )
}
