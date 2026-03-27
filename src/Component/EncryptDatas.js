
import CryptoJS from "crypto-js";

export const encryptData = (data) => {
  try {
    // Générer une clé aléatoire de 16 octets => clé hex 32 caractères
    const randomKey = CryptoJS.lib.WordArray.random(16).toString(CryptoJS.enc.Hex);

    // Générer un IV aléatoire de 16 octets
    const iv = CryptoJS.lib.WordArray.random(16);

    // 🔥 Convertir la clé hex en WordArray à partir de l'encodage HEX
    const parsedKey = CryptoJS.enc.Hex.parse(randomKey);

    // Chiffrement AES
    const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), parsedKey, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    // Retour complet
    return btoa(
      encrypted.ciphertext.toString(CryptoJS.enc.Base64) +
      "::" +
      iv.toString(CryptoJS.enc.Base64) +
      "::" +
      randomKey // clé hex
    );
  } catch (error) {
    console.error("Erreur chiffrement:", error);
    return null;
  }
};
