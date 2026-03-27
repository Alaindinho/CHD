import 'swiper/css';
import 'swiper/css/pagination';
import '../Style/Test.css';
import { Autoplay, Pagination } from 'swiper/modules';
import "../Style/SwiperAccessories.css";
import SwiperCore from 'swiper';
import axios from 'axios';
import { decryptData } from './Decryptdata';
import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useNavigate } from 'react-router-dom';

export default function SwiperAccessories({ setProductDetail, setHideHeader2 }) {
    const [Accessories, setAccessories] = useState([]);
    const [swiperInstance, setSwiperInstance] = useState(null);
    SwiperCore.use([Autoplay]);
    const refProductItem =useRef(null);
    const navigate = useNavigate();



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
                            setAccessories(token);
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
                    setAccessories([]);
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

    const handleProductClick = (event, Product) => {
        setHideHeader2(true);
        if (refProductItem && !event.target.closest(".Add-to-cart")) {
            if (typeof (setProductDetail) === 'function') {
                setProductDetail(Product);
            }
            navigate("/ProductSheet");
        }
    }

    return (
        <div className="SwiperAccessories" >

            <Swiper
                slidesPerView={1}
                loop={true}
                pagination={{
                    clickable: true,
                }}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                modules={[Pagination, Autoplay]}
                className="mySwiperAccessories"
            >
                {Accessories && Accessories.map((product, key) =>
                    <SwiperSlide onMouseEnter={handleMouseEnter} key={key} onMouseLeave={handleMouseLeave}>
                        <div className='SwiperAccessoriesImages' onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                            {product.ProductImages &&
                                JSON.parse(product.ProductImages).slice(0, 1).map((image, index) =>
                                    <img src={`http://localhost:80/CecilehorizonDigitAPI/config/${image.replace('./', '')}`} key={index} onClick={(event) => handleProductClick(event, product)} alt="Accessories Images" />

                                )

                            }
                        </div>
                    </SwiperSlide>
                )
                }
            </Swiper>
        </div>
    )
}