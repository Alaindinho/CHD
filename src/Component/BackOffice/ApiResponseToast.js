// Gere l'afficarge des reponse du serveur


import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import "../../Style/BackOffice/ApiResponseToast.css"; // Importation du CSS
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

const ApiResponseToast = ({ message, type, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (message) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
                onClose && onClose();
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    if (!visible) return null;

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={`toast-container ${type === "error" ? "toast-error" : "toast-success"}`}
        >
            <span>{message}</span>
            <span className="toast-button" onClick={() => setVisible(false)}>
                <FontAwesomeIcon icon={faTimes} />
            </span>
        </motion.div>
    );
};

export default ApiResponseToast;
