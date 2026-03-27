import { Route, Routes, useNavigate } from "react-router-dom";
import Home from "./Home";
import CartPage from "./Component/CartPage";
import BackOfficeHome from "./Component/BackOffice/BackOfficeHome";
import { useEffect, useRef } from "react";
import Register from "./Component/BackOffice/Register";
import Login from "./Component/BackOffice/Login";
import useInactivityTimeout from "./Component/Session/UseInactivityTimeout";
import axios from "axios";
import { useState } from "react";
import ProductResult from "./Component/ProductResult";
import ProductSheet from "./Component/ProductSheet";
import ScrollToTop from "./Component/ScrollToTop";
import StepProgress from "./Component/StepProgress";
import CompleteRegister from "./Component/BackOffice/CompleteRegister";
import ValidationStore from "./Component/ValidationStore";
import ProfilAccountInfo from "./Component/ProfilAccountInfo";
import ProfilUserInfo from "./Component/ProfilUserInfo";
import ProcessingPage from "./Component/ProcessingPage";
import Felicitation from "./Component/Felicitation";
import FAQ from "./Component/FAQData";
import WithdrawPage from "./Component/Withdraw/WithdrawPage";
import ForgotPasswordOverlay from "./Component/ForgotPasswordOverlay";


const checkSession = (navigate) => {
    axios.get('http://localhost:80/CecilehorizonDigitAPI/config/checkSession', {
        withCredentials: true
    }).then(
        function (response) {
            console.log('response.data', response.data);
            if (response.data.Status === 0) {
                console.log('message', response.data.Message);


            } else if (response.data.Status === 1) {
                console.log('message1', response.data.Message);
                localStorage.removeItem("customer");
                // navigate("/login");
            }

        }
    );
}

function ConfigRoute() {

    const navigate = useNavigate();
    const [productItems, setProductItems] = useState(null);
    const [conditionItem, setConditionItem] = useState({});
    const [source, setSource] = useState();
    const [register, setRegister] = useState(false);
    const [querySearch, setQuerySearch] = useState();
    const [ProductDetail, setProductDetail] = useState();
    const [hideHeader2, setHideHeader2] = useState(false);
    const [isCardProvider, setIsCardProvider] = useState(false);
    const RefIsCardProvider = useRef(false);


    localStorage.setItem("RefIsCardProvider", JSON.stringify(RefIsCardProvider.current));

    // Fonction de déconnexion
    const logout = () => {
        const customer = localStorage.getItem("customer");

        if (!customer) return; // Si aucun utilisateur connecté, on ne fait rien.

        axios.post('http://localhost:80/CecilehorizonDigitAPI/config/logout', {
            withCredentials: true
        }).then(() => {

            localStorage.removeItem("customer");
            navigate("/login"); // Redirige vers la page de connexionF

        });
    }
    // useEffect(() => {
    //     console.log("ConfigRoute - Nouveau conditionItem :", conditionItem);
    // }, [conditionItem]);

    useEffect(() => {
        console.log("ConfigRoute - hideHeader2 a changé :", hideHeader2);

    }, [hideHeader2]);
    useEffect(() => {
        console.log("ConfigRoute - productItems a changé :", productItems);

    }, [productItems]);





    // Appliquer le timeout d'inactivité (ex: 5 minutes = 5 * 60 * 1000 ms)

    useInactivityTimeout(logout, 30 * 60 * 1000);
    // useEffect(() => { 

    //     const userSession = localStorage.getItem("customer");
    //     if (userSession) {
    //         console.log("Session trouvée :", JSON.parse(userSession));
    //     } else {
    //         console.log("Aucune session trouvée");
    //     }
    // }, []);

    // useEffect(() => {
    //     const interval = setInterval(() => {
    //         checkSession(navigate);
    //     }, 6000); // Vérifie toutes les 60 secondes

    //     return () => clearInterval(interval); // Nettoie l'intervalle au démontage
    // }, []);



    return (
        <div>
            <ScrollToTop />
            <Routes>
                <Route index element={<Home
                    setProductItems={setProductItems}
                    productItems={productItems}
                    setConditionItem={setConditionItem}
                    conditionItem={conditionItem}
                    setSource={setSource}
                    source={source}
                    setQuerySearch={setQuerySearch}
                    querySearch={querySearch}
                    setProductDetail={setProductDetail}
                    setHideHeader2={setHideHeader2}
                    setRegister={setRegister}
                />} />

                <Route path="/Home" element={<Home
                    setProductItems={setProductItems}
                    productItems={productItems}
                    setConditionItem={setConditionItem}
                    conditionItem={conditionItem}
                    setSource={setSource}
                    setRegister={setRegister}
                    source={source}
                    setQuerySearch={setQuerySearch}
                    querySearch={querySearch}
                    setProductDetail={setProductDetail}
                    setHideHeader2={setHideHeader2}
                />} />

                <Route path="/CartPage" element={<CartPage
                    setProductItems={setProductItems}
                    productItems={productItems}
                    setConditionItem={setConditionItem}
                    conditionItem={conditionItem}
                    setSource={setSource}
                    source={source}
                    setQuerySearch={setQuerySearch}
                    querySearch={querySearch}
                    setProductDetail={setProductDetail}
                    setHideHeader2={setHideHeader2}
                    setIsCardProvider={setIsCardProvider}
                    RefIsCardProvider={RefIsCardProvider}

                />} />

                <Route path="/BackOfficeHome" element={<BackOfficeHome />} />
                <Route path="/ProductResult" element={<ProductResult />} />
                <Route path="/Register" element={<Register
                    setProductItems={setProductItems}
                    source={source}
                    register={register}

                />} />
                <Route path="/Login" element={<Login
                    setProductItems={setProductItems}
                    setRegister={setRegister}
                />} />
                <Route path="/ProductSheet" element={<ProductSheet
                    ProductDetail={ProductDetail}
                    setProductItems={setProductItems}
                    hideHeader2={hideHeader2}
                    setHideHeader2={setHideHeader2}
                    setProductDetail={setProductDetail}
                    setQuerySearch={setQuerySearch}
                />} />

                <Route path="/StepProgress" element={<StepProgress
                    setHideHeader2={setHideHeader2}
                    setProductDetail={setProductDetail}
                    isCardProvider={isCardProvider.current}
                    RefIsCardProvider={RefIsCardProvider}
                    setRegister={setRegister}
                    register={register}
                />} />
                <Route path="/CompleteRegister" element={<CompleteRegister />} />
                <Route path="/ValidationStore" element={<ValidationStore />} />
                <Route path="/ProfilAccountInfo" element={<ProfilAccountInfo />} />
                <Route path="/ProfilUserInfo" element={<ProfilUserInfo />} />
                <Route path="/ProcessingPage" element={<ProcessingPage />} />
                <Route path="/Felicitation" element={<Felicitation />} />
                <Route path="/ForgotPasswordOverlay" element={<ForgotPasswordOverlay/>} />
                <Route path="/FAQ" element={<FAQ
                    setProductItems={setProductItems}
                    productItems={productItems}
                    setConditionItem={setConditionItem}
                    conditionItem={conditionItem}
                    setSource={setSource}
                    source={source}
                    setQuerySearch={setQuerySearch}
                    querySearch={querySearch}
                    setProductDetail={setProductDetail}
                    setHideHeader2={setHideHeader2}

                />} />
                <Route path="/WithdrawPage" element={<WithdrawPage
                    setProductItems={setProductItems}
                    productItems={productItems}
                    setConditionItem={setConditionItem}
                    conditionItem={conditionItem}
                    setSource={setSource}
                    source={source}
                    setQuerySearch={setQuerySearch}
                    querySearch={querySearch}
                    setProductDetail={setProductDetail}
                    setHideHeader2={setHideHeader2}
                />} />

            </Routes>
        </div>
    );
}

export default ConfigRoute;