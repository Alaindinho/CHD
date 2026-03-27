import axios from "axios";

export const Commission = () => {

    const DistributeCommissionsOnNewPlacement = async (NewCustomerSponsorID) => {
        const data = {
            "NewCustomerSponsorID": NewCustomerSponsorID
        }

        try {
            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/DistributeCommissionsOnNewPlacement/",
                data,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors de la distribution des commission :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        }
    }

    return DistributeCommissionsOnNewPlacement;
};
