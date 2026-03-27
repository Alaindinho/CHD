// hooks/useLocalStorage.js

// afficher les produit du panier lors de la creation d'une boutique gere la persstance de isCartProvider
import { useState, useEffect } from "react";

export default function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn("Erreur lecture localStorage", error);
            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(storedValue));
        } catch (error) {
            console.warn("Erreur écriture localStorage", error);
        }
    }, [key, storedValue]);

    return [storedValue, setStoredValue];
}
