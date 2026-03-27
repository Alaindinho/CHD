import axios from "axios";

export const Transaction = () => {

    const InsertTransaction = async (CustomerID, Amount, PaiementID, Direction, Status, setloading) => {
        setloading(true);
        const data = {
            "CustomerID": CustomerID,
            "Amount": Amount,
            "PaiementID": PaiementID,
            "Status": Status,
            "Direction": Direction
        }

        try {
            //await new Promise(resolve => setTimeout(resolve, 3000)); // simulate delay
            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/InsertTransaction/",
                data,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors de la transaction :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        } finally {
            setloading(false);
        }
        
    }

    return InsertTransaction;
};
