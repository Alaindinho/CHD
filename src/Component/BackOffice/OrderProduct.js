import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "../../Style/BackOffice/CategorieConfirmdeleted.css";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useRef } from "react";
import { ShoppingCart } from "lucide-react";
import "../../Style/BackOffice/OrderProduct.css";

export default function OrderProduct({ productList, closeModalOrderProduct }) {
    const RefcloseModal = useRef(null);

  
    const handleFormclickOutside = (event) => {
        if (RefcloseModal.current && !RefcloseModal.current.contains(event.target)) {
            closeModalOrderProduct();
        }
    }

    useEffect(() => {
        document.addEventListener('mousedown', handleFormclickOutside);

        return () => {
            document.removeEventListener('mousedown', handleFormclickOutside);
        };
    }, []);


    return (
        <div className="modal-overlayOrderProduct">

            <div className="modal-contentOrderProduct" ref={RefcloseModal}>
                <div onClick={closeModalOrderProduct} className="closeModalOrderProduct"><FontAwesomeIcon icon={faTimes}></FontAwesomeIcon></div>
                <div className="OrderProduct">
                    {productList.length > 0 &&
                        productList.map((product, index) => (
                            <div key={index} className="ProductItems" >

                                <div className="ProductImage">
                                    <ShoppingCart  className="cart"/>
                                </div>

                                <div className="ProductName">
                                    <ul>
                                        <li className="textName" > {product.ProductName}</li>
                                        <li ><span className="Productqty">Qté: {product.Quantity}</span> </li>
                                    </ul>
                                   
                                </div>
                                <div className="ProductImage">
                                    <span className="price">${product.Price}</span>
                                </div>
                            </div>

                        ))}
                </div>

            </div>
        </div>
    )
}