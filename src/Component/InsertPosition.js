import axios from "axios";

export const Position = () => {

    const insertPosition = async (FatherSponsorID, CustomerSponsorID, Side, setloading) => {
        setloading(true);
        const data = {
            "FatherSponsorID"  : FatherSponsorID,
            "CustomerSponsorID": CustomerSponsorID,
            "Side": Side
        }

        try {
            //await new Promise(resolve => setTimeout(resolve, 3000)); // simulate delay
            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/insertPosition/",
                data,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors du positionnnement :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        } finally {
            setloading(false);
        }
    }

    return insertPosition;
};
