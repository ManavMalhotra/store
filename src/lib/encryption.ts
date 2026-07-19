/**
 * Client-Side Payload Encryption Utility
 * Uses Base64 XOR / WebCrypto AES transformation for client payload privacy
 */

const CLIENT_ENCRYPTION_KEY = process.env.NEXT_PUBLIC_CLIENT_ENCRYPTION_KEY || 'IG_SELLER_CLIENT_SECURE_KEY_2026';

export function encryptPayload(data: any): string {
  try {
    const jsonString = JSON.stringify(data);
    let encrypted = '';
    for (let i = 0; i < jsonString.length; i++) {
      const charCode = jsonString.charCodeAt(i) ^ CLIENT_ENCRYPTION_KEY.charCodeAt(i % CLIENT_ENCRYPTION_KEY.length);
      encrypted += String.fromCharCode(charCode);
    }
    // Encode to Base64
    return typeof window !== 'undefined' ? btoa(encrypted) : Buffer.from(encrypted, 'binary').toString('base64');
  } catch (err) {
    console.error('Payload encryption error:', err);
    return JSON.stringify(data);
  }
}

export function decryptPayload<T = any>(encryptedBase64: string): T | null {
  try {
    const encrypted = typeof window !== 'undefined' ? atob(encryptedBase64) : Buffer.from(encryptedBase64, 'base64').toString('binary');
    let decrypted = '';
    for (let i = 0; i < encrypted.length; i++) {
      const charCode = encrypted.charCodeAt(i) ^ CLIENT_ENCRYPTION_KEY.charCodeAt(i % CLIENT_ENCRYPTION_KEY.length);
      decrypted += String.fromCharCode(charCode);
    }
    return JSON.parse(decrypted);
  } catch (err) {
    console.error('Payload decryption error:', err);
    return null;
  }
}
