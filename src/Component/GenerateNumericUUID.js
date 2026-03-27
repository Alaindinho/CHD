export default function generateNumericUUID(length) {
    const digits = '0123456789';
    let uuid = '';
    for (let i = 0; i < length; i++) {
        uuid += digits[Math.floor(Math.random() * digits.length)];
    }
    return uuid;
}