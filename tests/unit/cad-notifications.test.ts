import { describe, it, expect } from 'vitest';
import { convertCurrency, formatCurrency } from '../../src/lib/currency';
import { triggerOrderNotifications, generateFreeWhatsAppLink } from '../../src/lib/notifications';
import { SEED_ORDERS } from '../../src/lib/seed-data';

describe('100% Free Stack - Optional Customer Alerts & Seller Always-Notified', () => {
  it('should format and convert Canadian Dollars (CAD) correctly', () => {
    const cadFormatted = formatCurrency(149.99, 'CAD');
    expect(cadFormatted).toBe('CA$149.99');

    const convertedCAD = convertCurrency(1000, 'INR', 'CAD');
    expect(convertedCAD).toBe(16.0);
  });

  it('should always notify the seller even if customer opts out of notifications', async () => {
    const order = SEED_ORDERS[0];
    
    // Customer Opted Out (customerOptIn = false)
    const notifsOptOut = await triggerOrderNotifications(order, 'paid', false);
    expect(notifsOptOut.length).toBe(2);
    expect(notifsOptOut[0].recipient).toBe('seller');
    expect(notifsOptOut[1].recipient).toBe('seller');
    
    // Ensure no customer messages generated when opted out
    const hasCustomerNotif = notifsOptOut.some(n => n.recipient === 'customer');
    expect(hasCustomerNotif).toBe(false);
  });

  it('should notify both customer and seller when customer opts in', async () => {
    const order = SEED_ORDERS[0];
    
    // Customer Opted In (customerOptIn = true)
    const notifsOptIn = await triggerOrderNotifications(order, 'paid', true);
    expect(notifsOptIn.length).toBe(3);
    const hasCustomerNotif = notifsOptIn.some(n => n.recipient === 'customer');
    expect(hasCustomerNotif).toBe(true);
  });
});
