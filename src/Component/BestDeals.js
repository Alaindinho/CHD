import React, { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay} from 'swiper/modules'; 
import SwiperCore from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import '../Style/BestDeals.css';
import { faCaretLeft, faCaretRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';
import useSession from './UseSession';
import AlertMessage from './AlertMessage';
import useLocalStorage from './Hook/UseLocalStorage';

function BestDeals({RefIsCardProvider}) {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const swiperBestDealsRef = useRef(null);
    SwiperCore.use([Navigation]); // Supprimer Autoplay
    const nextButtonBestDealsRef = useRef(null);
    const prevButtonBestDealsRef = useRef(null);
    const navigate = useNavigate();
    const { isSessionActive, sessionCustomerID } = useSession();
    const [ShowAlertMessage, setShowAlertMessage] = useState(false);
    const [isCardProvider, setIsCardProvider] = useLocalStorage("isCardProvider", false);



    
    // Utiliser un useEffect pour définir les références de navigation après un délai
    useEffect(() => {
        const updateNavigation = () => {
            if (swiperInstance && nextButtonBestDealsRef.current && prevButtonBestDealsRef.current) {
                swiperInstance.params.navigation.nextEl = nextButtonBestDealsRef.current;
                swiperInstance.params.navigation.prevEl = prevButtonBestDealsRef.current;
                swiperInstance.navigation.update();
            }
        };

        const timeoutId = setTimeout(updateNavigation, 100); // Délai de 100ms pour s'assurer que tout est chargé

        return () => clearTimeout(timeoutId); // Nettoyer le délai si le composant est démonté
    }, [swiperInstance, nextButtonBestDealsRef, prevButtonBestDealsRef]);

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

    // Fonction pour aller à la slide suivante
    const goToNextSlide = () => {
        if (swiperBestDealsRef.current) {
            swiperBestDealsRef.current.swiper.slideNext();
        }
    };

    // Fonction pour revenir à la slide précédente
    const goToPrevSlide = () => {
        if (swiperBestDealsRef.current) {
            swiperBestDealsRef.current.swiper.slidePrev();
        }
    };

    const handleStateNowClick = () => {
        // RefIsCardProvider.current = false;
        setIsCardProvider(false);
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
        <div className='BestDeals'>
            <div className="BestDeals-title">
                <h1>Meilleures Affaires</h1>
                <div className="hr"></div>
            </div>
            <Swiper
                ref={swiperBestDealsRef}
                // install Swiper modules
                modules={[Navigation, Autoplay]}
                spaceBetween={0}
                slidesPerView={1}
                navigation={{
                    nextEl: nextButtonBestDealsRef.current,
                    prevEl: prevButtonBestDealsRef.current,
                }}
                pagination={{ clickable: true }}
                onSwiper={(swiper) => setSwiperInstance(swiper)}
                className="myBestDealsSwiper"
                autoplay={{
                    delay: 10000,
                    disableOnInteraction: false,
                }}
                loop={true}
            >
                <SwiperSlide>
                    <div className="main-swiper-BestDeals" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                        <div className="BestDeals-swiper-content">
                            <div class="focus">
                                <div class="focus--mask">
                                    <div class="focus--mask-inner">Focus</div>
                                </div>
                            </div>
                            <div className="BestDeals-swiper-text">
                                <h1>Ne perdez pas de vue l'objectif</h1>
                                <p>Ouvrez votre boutique dès maintenant.</p>
                            </div>
                            <div className="BestDeals-swiper-button">
                                <button onClick={handleStateNowClick}>Commencer </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="main-swiper-BestDeals" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                        <div className="BestDeals-swiper-content">
                            <div className="BestDeals-swiper-text">
                                <h1>Lancez votre business en 3 clics</h1>
                                <p>Simple, rapide et sans stress.</p>
                            </div>
                            <div className="BestDeals-swiper-button">
                                <button onClick={handleStateNowClick}>Suivre les étapes</button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                
            </Swiper>
            <div ref={nextButtonBestDealsRef} className="swipers-BestDeals-button-next" onClick={goToNextSlide}>
                <FontAwesomeIcon icon={faCaretRight} className='swipersicon-BestDeals' />
            </div>
            <div ref={prevButtonBestDealsRef} className="swipers-BestDeals-button-prev" onClick={goToPrevSlide}>
                <FontAwesomeIcon icon={faCaretLeft} className='swipersicon-BestDeals' />
            </div>
            {ShowAlertMessage && <AlertMessage closeModalAlertMessage={() => setShowAlertMessage(false)} />}
        </div>
    );
}

export default BestDeals;
