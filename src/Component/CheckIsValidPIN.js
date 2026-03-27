import axios from "axios";

export const ControlPIN = () => {
    const CheckIsValidPIN = async (Data, setloading) => {
        setloading(true);

        try {
          
            //await new Promise(resolve => setTimeout(resolve, 3000)); // simulate delay

            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/CheckIsValidPIN/",
                {data:Data}, // pas besoin de JSON.stringify ici
                {
                    // headers: { "Content-Type": "application/json" },
                    withCredentials: true,
                }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors de la recuperation du solde :", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        } finally {
            setloading(false);
        }
    }

    return CheckIsValidPIN;
};
