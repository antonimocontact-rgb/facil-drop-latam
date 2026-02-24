import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  const { orderId, productName, customerName, customerAddress, customerPhone } = await req.json();

  // ←←← AQUÍ PEGÁS TU TOKEN DE CJDROPSHIPPING (lo conseguís gratis en 2 min)
  const CJ_TOKEN = 'TU_CJ_API_TOKEN_AQUI';

  const orderData = {
    order_id: orderId,
    products: [{
      product_id: "CJ-product-id-ejemplo", // después lo cambiamos por real
      quantity: 1,
      price: 29.99
    }],
    shipping_address: {
      name: customerName,
      address: customerAddress,
      phone: customerPhone,
      country: "UY"
    }
  };

  try {
    const response = await fetch('https://api.cjdropshipping.com/api/order/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'CJ-Access-Token': CJ_TOKEN
      },
      body: JSON.stringify(orderData)
    });

    const result = await response.json();
    return Response.json({ success: true, cjOrderId: result.data?.order_id || 'SIMULADO' });
  } catch (e) {
    return Response.json({ success: false, message: 'Error al enviar a CJ' });
  }
}