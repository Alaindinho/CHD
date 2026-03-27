import axios from "axios";

export const SendNotification = () => {

    const SendNotificationCustomerInfo = async (CustomerSponsorID, CustomerTemporalPIN) => {
        const data = {
            "CustomerSponsorID": CustomerSponsorID,
            "CustomerTemporalPIN": CustomerTemporalPIN,

        }

        try {
            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/SendNotificationCustomerInfo/",
                data,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors de l'envoie des info du client :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        }
    }

    return SendNotificationCustomerInfo;
};
