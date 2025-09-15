import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { invoiceAmount, gstRate, supplyType, discount } = body;

    // Validation
    if (!(invoiceAmount > 0)) {
      return NextResponse.json({ error: 'Invoice amount must be greater than 0' }, { status: 400 });
    }
    
    if (gstRate < 0 || gstRate > 100) {
      return NextResponse.json({ error: 'GST rate must be between 0 and 100' }, { status: 400 });
    }
    
    if (discount < 0) {
      return NextResponse.json({ error: 'Discount cannot be negative' }, { status: 400 });
    }
    
    if (discount >= invoiceAmount) {
      return NextResponse.json({ error: 'Discount must be less than invoice amount' }, { status: 400 });
    }
    
    if (!['intra', 'inter'].includes(supplyType)) {
      return NextResponse.json({ error: 'Supply type must be intra or inter' }, { status: 400 });
    }

    // Calculations
    const taxable = Number((invoiceAmount - discount).toFixed(2));
    const gstAmount = Number(((taxable * gstRate) / 100).toFixed(2));
    const isIntra = supplyType === 'intra';
    const cgst = isIntra ? Number((gstAmount / 2).toFixed(2)) : 0;
    const sgst = isIntra ? Number((gstAmount / 2).toFixed(2)) : 0;
    const igst = isIntra ? 0 : gstAmount;
    const total = Number((taxable + gstAmount).toFixed(2));

    return NextResponse.json({
      gstAmount,
      cgst,
      sgst,
      igst,
      total
    });

  } catch (error) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}
