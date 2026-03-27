import axios from "axios";

export const Orders = () => {

    const InsertCommand = async (CustomerID, Amount, Products, reciverAdress, reciverPhone, reciverName, setloading) => {
        setloading(true);
        const data = {
            "CustomerID": CustomerID,
            "Amount": Amount,
            "Product": Products,
            "Adress": reciverAdress,
            "PhoneNumber": reciverPhone,
            "reciverName": reciverName
        }

        try {
            //await new Promise(resolve => setTimeout(resolve, 3000)); // simulate delay
            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/InsertCommand/",
                data,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors de la commande :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        } finally {
            setloading(false);
        }
    }

    return InsertCommand;
};
