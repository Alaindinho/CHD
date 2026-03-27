import axios from "axios";

export const BonusPositionnement = () => {

    const Bonus = async (InitiatorSponsorID, ReciverSponsorID) => {
        // setloading(true);
        const data = {
            "InitiatorSponsorID": InitiatorSponsorID,
            "ReciverSponsorID": ReciverSponsorID
        }
        // console.log('data:', data);
        console.log('data:', JSON.stringify(data, null, 2));

       
        try {
            //await new Promise(resolve => setTimeout(resolve, 3000)); // simulate delay
            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/Bonus/",
                data,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors du depot du bonus :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        } 
        // finally {
        //     setloading(false);
        // }
    }

    return Bonus;
};
