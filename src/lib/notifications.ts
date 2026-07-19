import { Order, NotificationLog } from '@/types';

/**
 * 100% ZERO-COST & FREE Messaging System with Optional Customer Opt-In
 */

export function generateFreeWhatsAppLink(phone: string, text: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export async function triggerOrderNotifications(
  order: Order,
  event: 'paid' | 'packed' | 'shipped' | 'delivered',
  customerOptIn: boolean = true
): Promise<NotificationLog[]> {
  const logs: NotificationLog[] = [];
  const timestamp = new Date().toISOString();

  // 1. BUSINESS OWNER ALWAYS GETS NOTIFIED (Web Push & Seller Email)
  if (event === 'paid') {
    const sellerMsg = `💰 New Order Received! Order ${order.id} (${order.totalAmount} ${order.currency}) paid. Net Payout: ₹${order.sellerPayoutAmount}.`;
    
    logs.push({
      id: `notif-${Date.now()}-seller-push`,
      orderId: order.id,
      recipient: 'seller',
      channel: 'push',
      message: sellerMsg,
      timestamp,
    });

    logs.push({
      id: `notif-${Date.now()}-seller-email`,
      orderId: order.id,
      recipient: 'seller',
      channel: 'email',
      message: `Official Order Receipt for Store Owner: Order ${order.id} confirmed.`,
      timestamp,
    });

    // 2. CUSTOMER GETS NOTIFIED ONLY IF THEY OPTED IN
    if (customerOptIn) {
      const customerMsg = `🎉 Order Confirmed! Hello ${order.customerDetails.name}, your order ${order.id} (${order.totalAmount} ${order.currency}) is confirmed. Track: https://yourapp.com/track/${order.id}`;
      const customerWaLink = generateFreeWhatsAppLink(order.customerDetails.phone, customerMsg);

      logs.push({
        id: `notif-${Date.now()}-cust-wa`,
        orderId: order.id,
        recipient: 'customer',
        channel: 'whatsapp',
        message: `${customerMsg} (Free Link: ${customerWaLink})`,
        timestamp,
      });
    }
  } else if (event === 'shipped') {
    if (customerOptIn) {
      const shippedMsg = `🚚 Order Dispatched! Order ${order.id} shipped via Delhivery. Track: https://yourapp.com/track/${order.id}`;
      const customerWaLink = generateFreeWhatsAppLink(order.customerDetails.phone, shippedMsg);

      logs.push({
        id: `notif-${Date.now()}-cust-shipped`,
        orderId: order.id,
        recipient: 'customer',
        channel: 'sms',
        message: `${shippedMsg} (Free Link: ${customerWaLink})`,
        timestamp,
      });
    }
  }

  return logs;
}
