// import React from "react";
import CryptoJS from 'crypto-js';

export const decryptData = (encryptedData) => {
    // logique de ta fonction utilisant param1 et param2
    try {
        // Décoder les données chiffrées de base64
        const decodedData = atob(encryptedData);

        // Séparer les données chiffrées et l'IV
        const part = decodedData.split('::');
        const encrypted = part[0];
        const iv = part[1];
        const key = part[2];


        // Convertir la clé en format utilisable par CryptoJS
        const parsedKey = CryptoJS.enc.Utf8.parse(key);

        // Déchiffrement
        const decrypted = CryptoJS.AES.decrypt(
            { ciphertext: CryptoJS.enc.Base64.parse(encrypted) },
            parsedKey,
            { iv: CryptoJS.enc.Base64.parse(iv), mode: CryptoJS.mode.CBC, padding: CryptoJS.pad.Pkcs7 }
        );

        // Convertir les données déchiffrées en texte lisible
        const decryptedData = decrypted.toString(CryptoJS.enc.Utf8);

        return decryptedData;
    } catch (error) {
        console.error("Erreur lors du déchiffrement:", error);
        return null;
    }

};