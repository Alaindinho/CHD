import axios from "axios";

export const WriteLogs = () => {

    const WriteLogsProcess = async (CustomerID, Step, Status, Message, SuccessCount, FailedCount) => {
    
        const data = {
            "CustomerID": CustomerID,
            "Step": Step,
            "Status": Status,
            "Message": Message,
            "SuccessCount": SuccessCount,
            "FailedCount": FailedCount
        }

        try {
            const response = await axios.post(
                "http://localhost:80/CecilehorizonDigitAPI/config/WriteLogsProcess/",
                data,
                { withCredentials: true }
            )

            return response.data; // <- retourner la réponse ici

        } catch (error) {
            console.error("Erreur lors de l'eregistrement du log:", error);
            return { Status: 0, Message: "Erreur de réseau" }; // ou un autre format d'erreur

        } 
    }

    return WriteLogsProcess;
};
