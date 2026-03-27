import './Home.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAnglesUp, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import Header from './Component/Header';
import Swiperbanner from './Component/Swiperbanner';
import SwiperNewProduct from './Component/SwiperNewProduct';
import Footer from './Component/Footer';
import RecommendedProducts from './Component/RecommendedProducts';
import BestDeals from './Component/BestDeals';
import SwiperProductsonSale from './Component/SwiperProductsonSale';
import Accessories from './Component/Accessories';
import ProductResult from './Component/ProductResult';
import { useEffect, useRef, useState } from 'react';
import ButtonLoader1 from './Component/BackOffice/ButtonLoader1';
import { UseSelectAllProduct } from './Component/UseSelectAllProduct';
import ScrollProduct from './Component/ScrollProduct';
import FlashGallery from './Component/FlashGallery';
import { decryptData } from './Component/Decryptdata';
import axios from 'axios';
import InfinityScroll from './Component/InfinityScroll';

function Home({ setProductItems, productItems, conditionItem, setConditionItem, setSource, source, querySearch, setQuerySearch, setProductDetail, setHideHeader2, RefIsCardProvider, RefFaqComponent, setRegister }) {
  // const [loading, setloading] = useState(false);
  const [categorieType, setCategorieType] = useState();
  const [infinityData, setInfinityData] = useState([]);
  const [visibleCount, setVisibleCount] = useState(2); // Affiche 2 catégories au début
  const selectAllProduct = UseSelectAllProduct();
  const footerRef = useRef(null);


  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // pour un défilement en douceur
    });
  }

  useEffect(() => {

    setSource("home");
  }, [productItems]);

  const handleSeeMore = (CategorieType) => {
    if (typeof setCategorieType === 'function') {
      setCategorieType(CategorieType);
    }
    selectAllProduct(setQuerySearch, setProductItems);
  };


  const GetInfinityData = () => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/getInfinityData', {
      withCredentials: true
    }).then(
      function (Response) {

        if (Response.data.Status === 0) {
          const encryptedDatas = Response.data.Token;

          const decrypted = decryptData(encryptedDatas);
          if (decrypted) {
            try {
              const token = JSON.parse(decrypted);
              setInfinityData(token);
              console.log('token4', token);

              // setLoading(false);
              // setquery([]);
            } catch (e) {
              console.error("Erreur lors de l'analyse des données JSON déchiffrées:", e);
            }
          } else {
            console.error("Erreur lors du déchiffrement");
          }

        } else {
          setInfinityData([]);
          console.log("No Data :", Response.data);
        }
      });

  }
  useEffect(() => {
    GetInfinityData();
  }, []);

  const handleScroll = () => {
    if (!footerRef.current) return;

    const footerTop = footerRef.current.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // Si le haut du footer est dans la fenêtre ou très proche
    if (footerTop - windowHeight < 100) {
      setVisibleCount(prev => Math.min(prev + 2, infinityData.length));
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [infinityData]);




  return (
    <div className="Home">
      <header>
        <Header
          setProductItems={setProductItems}
          conditionItem={conditionItem}
          setQuerySearch={setQuerySearch}
          setProductDetail={setProductDetail}
          setHideHeader2={setHideHeader2}
          setSource={setSource}
          setRegister={setRegister}
        />
      </header>
      <div className="page-body">
        {productItems ?
          <div className='categoryContent'>
            <ProductResult
              setConditionItem={setConditionItem}
              setProductItems={setProductItems}
              productItems={productItems}
              source={source}
              querySearch={querySearch}
              setProductDetail={setProductDetail}
              setHideHeader2={setHideHeader2}
            />
          </div>
          :
          <div>
            <div className='Swiperbanner'>
              <Swiperbanner
                RefIsCardProvider={RefIsCardProvider}
                setRegister={setRegister}
              />
            </div>
            <div className='new-product'>
              <SwiperNewProduct
                setProductDetail={setProductDetail}
                setHideHeader2={setHideHeader2}
                setProductItems={setProductItems}
                setQuerySearch={setQuerySearch}
              />
            </div>
            <div className='categories'>
              <div className='productsearch'>
                <ScrollProduct
                  setProductDetail={setProductDetail}
                  setHideHeader2={setHideHeader2}
                />
              </div>
            </div>
            <div className='categories'>
              <div className='categoriegroup'>
                <div className='RecommendedProducts'>
                  <RecommendedProducts
                    setProductDetail={setProductDetail}
                    setHideHeader2={setHideHeader2}
                  />
                </div>
                <h1 className='categorietitle'>
                  <span>Produits recommandés</span>
                  <button onClick={() => handleSeeMore('RecommentedProduct')}><span> Voir plus <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span></button>
                  {/* <button onClick={() => handleSeeMore('RecommentedProduct')}>{loading && categorieType === 'RecommentedProduct' ? <span className="btnloading"><ButtonLoader1 /></span> : <span> <span> Voir plus <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span></span>}</button> */}

                </h1>
              </div>
            </div>
            <div className='Meilleuresaffaires'>
              <BestDeals RefIsCardProvider={RefIsCardProvider} />
            </div>
            <div className='categories'>
              <FlashGallery
                setProductDetail={setProductDetail}
                setHideHeader2={setHideHeader2}
              />
            </div>
            <div className='categories'>
              <div className='categoriegroup'>
                <div className='ProductsonSale'>
                  <SwiperProductsonSale
                    setProductDetail={setProductDetail}
                    setHideHeader2={setHideHeader2}
                  />
                </div>
                <h1 className='categorietitle'>
                  <span>Produits en promotion</span>
                  <button onClick={() => handleSeeMore('ProductOnSale')}><span> Voir plus <FontAwesomeIcon icon={faArrowRight} className="header-icon"></FontAwesomeIcon> </span> </button>
                </h1>
              </div>
              <div className='AccessoriesProduct'>
                <Accessories
                  setProductDetail={setProductDetail}
                  setHideHeader2={setHideHeader2}
                  setProductItems={setProductItems}
                  setQuerySearch={setQuerySearch}
                />
              </div>
            </div>
            <div>
              {infinityData.slice(0, visibleCount).map((cat, index) => (
                <div className='categories' key={index}>
                  <div className='productsearch'>
                    <InfinityScroll
                      cat={cat}
                      setProductDetail={setProductDetail}
                      setHideHeader2={setHideHeader2}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        }
      </div>

      {/* <div className='Meilleuresaffaires'>
          <Test/>
      </div> */}
      <div  ref={footerRef}>
        <Footer />
      </div>

      <FontAwesomeIcon icon={faAnglesUp} className='go-up' onClick={scrollToTop}></FontAwesomeIcon>
    </div>
  );
}

export default Home;
