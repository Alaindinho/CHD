// UseSelectAllProduct.js
import { useNavigate } from "react-router-dom";
import { decryptData } from "./Decryptdata";
import axios from "axios";

export const UseSelectAllProduct = () => {
    const navigate = useNavigate();

    const SelectAllProduct = (setQuerySearch, setProductItems) => {


        axios
            .get("http://localhost:80/CecilehorizonDigitAPI/config/SelectAllProduct/", {
                withCredentials: true,
            })
            .then((Response) => {
                if (Response.data.Status === 0) {
                    const encryptedDatas = Response.data.Token;
                    const decrypted = decryptData(encryptedDatas);

                    if (decrypted) {
                        try {
                            const token = JSON.parse(decrypted);
                            setQuerySearch("All");
                            setProductItems(token);
                            navigate("/Home");
                        } catch (e) {
                            console.error("Erreur JSON :", e);
                        }
                    } else {
                        console.error("Erreur de déchiffrement");
                    }
                } else if (Response.data.Status === 1) {
                    console.log("Pas de données :", Response.data);
                    setProductItems([]);
                }
            });
    };

    return SelectAllProduct;
};
