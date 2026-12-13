const crypto = require('crypto');

const ALGORITHM = 'aes-256-gcm';
const KEY = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');

function encryptPII(plainText) {
    if (!plainText) return null;
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
    let encrypted = cipher.update(plainText, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag().toString('hex');
    return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

function decryptPII(cipherText) {
    if (!cipherText) return null;
    const [ivHex, authTagHex, encryptedHex] = cipherText.split(':');
    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, Buffer.from(ivHex, 'hex'));
    decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}

// Contoh: "3275011203900004" -> "3275********0004"
function maskSensitive(value, visibleStart = 4, visibleEnd = 4) {
    if (!value || value.length <= visibleStart + visibleEnd) return '****';
    const start = value.slice(0, visibleStart);
    const end = value.slice(-visibleEnd);
    return `${start}${'*'.repeat(value.length - visibleStart - visibleEnd)}${end}`;
}

module.exports = { encryptPII, decryptPII, maskSensitive };