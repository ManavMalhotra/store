import { describe, it, expect } from 'vitest';
import { encryptPayload, decryptPayload } from '../../src/lib/encryption';

describe('Client-Side Payload Encryption', () => {
  it('should encrypt and decrypt customer checkout payloads correctly', () => {
    const originalPayload = {
      name: 'Priya Sharma',
      phone: '+91 98765 43210',
      totalAmount: 4999,
      items: [{ id: 'prod-101', title: '18k Emerald Royalty Choker' }],
    };

    const encrypted = encryptPayload(originalPayload);
    expect(encrypted).not.toBe(JSON.stringify(originalPayload));
    expect(typeof encrypted).toBe('string');

    const decrypted = decryptPayload(encrypted);
    expect(decrypted).toEqual(originalPayload);
  });
});
