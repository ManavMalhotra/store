import { NextResponse } from 'next/server';
import { generateDelhiveryAWB } from '@/lib/delhivery';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { orderId, consigneeName, consigneePhone, consigneeAddress, consigneePincode } = body;

    if (!orderId || !consigneeName || !consigneePhone || !consigneePincode) {
      return NextResponse.json({ error: 'Missing required shipping address parameters' }, { status: 400 });
    }

    const awbResult = generateDelhiveryAWB({
      orderId,
      consigneeName,
      consigneePhone,
      consigneeAddress,
      consigneePincode,
      pickupLocation: 'Store Primary Warehouse',
      weightGrams: 500,
    });

    return NextResponse.json(awbResult);
  } catch (error: any) {
    console.error('Delhivery API error:', error);
    return NextResponse.json({ error: 'Shipping dispatch failed' }, { status: 500 });
  }
}
