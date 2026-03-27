import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import SwiperCore from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';


import '../Style/Swiperbanner.css';
// import banner1 from '../Assetes/CHD-banner.PNG';
import banner1 from '../Assetes/CHD-banner11.PNG';
import banner2 from '../Assetes/CHD-banner2.PNG';
// import banner3 from '../Assetes/CHD-banner3.PNG';
import banner3 from '../Assetes/CHD-banner33.PNG';
import { useNavigate } from 'react-router-dom';
import useLocalStorage from './Hook/UseLocalStorage';
import useSession from './UseSession';
import AlertMessage from './AlertMessage';

function Swiperbanner({ RefIsCardProvider, setRegister }) {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const swiperRef = useRef(null);
    SwiperCore.use([Autoplay]);
    const navigate = useNavigate();
    const [isCardProvider, setIsCardProvider] = useLocalStorage("isCardProvider", false);
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);

    // Arrêter le défilement des sliders quand le curseur est positionné sur un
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

    const handleStateNowClick = () => {
        
        setIsCardProvider(false);
        if (typeof(setRegister)=== "function") {
            setRegister(true);
        }
        
        if (!isSessionActive) {
            setShowAlertMessage(true);
        } else {
            navigate("/StepProgress");
        }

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
        <div className='CHD_banner'>

            <Swiper
                ref={swiperRef}
                modules={[Navigation]}
                loop={true}
                // spaceBetween={0}
                // slidesPerView={1}
                navigation={true}
                pagination={{ clickable: true }}
                onSwiper={(swiper) => setSwiperInstance(swiper)}
                autoplay={{
                    delay: 10000,
                    disableOnInteraction: false,
                }}
                className="mySwiper_banner"

            >
                <SwiperSlide>
                    <div className="main-swiper" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                        <div className="swiper-content">
                            <div class="container">
                                <p>
                                    <span>
                                        The Future is Now.
                                    </span>
                                </p>
                                <p>
                                    <span>
                                        Take Action.
                                    </span>
                                </p>
                            </div>
                            <div className="swiper-button">
                                <button className='bounce-button' onClick={handleStateNowClick}>Commencer Maintenant</button>
                            </div>
                        </div>
                        <div className='swiper-content-img'>
                            <img src={banner1} alt="CHD-banner" />
                        </div>

                    </div>

                </SwiperSlide>
                <SwiperSlide>
                    <div className="main-swiper" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                        <div className="swiper-content">
                            <div className="swiper-text">
                                <h1>Devenez acteur de votre succès </h1>
                                <p>Commencez aujourd'hui et inspirez les autres à vous suivre</p>
                            </div>
                            <div className="swiper-button">
                                <button className='bounce-button' onClick={handleStateNowClick}>je me lance</button>
                            </div>
                        </div>
                        <div className='swiper-content-img'>
                            <img src={banner2} alt="CHD-banner2" />
                        </div>

                    </div>

                </SwiperSlide>
                <SwiperSlide>
                    <div className="main-swiper" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                        <div className="swiper-content">
                            <div className="swiper-text">
                                <h1>Chaque leader a commencé par un premier pas</h1>
                                <p>Rejoignez une communauté qui grandit avec vous.</p>
                            </div>
                            <div className="swiper-button">
                                {/* <button className='bounce-button' >Who We Are</button> */}
                                <button className='bounce-button' onClick={handleStateNowClick}>Comment ça marche</button>
                            </div>
                        </div>
                        <div className='swiper-content-img'>
                            <img src={banner3} alt="CHD-banner3" />
                        </div>

                    </div>

                </SwiperSlide>
                {/* )} */}
            </Swiper>
            {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
        </div>
    );
}

export default Swiperbanner;