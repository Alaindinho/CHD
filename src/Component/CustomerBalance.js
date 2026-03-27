import axios from "axios";

export const GetCustomerBalance = () => {
    const CustomerBalance = async (CustomerID, setloading) => {
        setloading(true);
   
        try {
            //await new Promise(resolve => setTimeout(resolve, 3000)); // simulate delay
            const response = await axios.get(
                `http://localhost:80/CecilehorizonDigitAPI/config/GetCustomerBalance/${CustomerID}`,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors de la recuperation du solde :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        } finally {
            setloading(false);
        }
    }

    return CustomerBalance;
};
