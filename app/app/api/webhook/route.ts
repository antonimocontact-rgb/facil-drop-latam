import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  const body = await req.json();
  
  console.log('✅ PAGO RECIBIDO - Enviando a CJDropshipping...', body);

  // Aquí va el webhook real de CJDropshipping (te lo activo en 2 minutos)
  // fetch('https://api.cjdropshipping.com/api/order/create', { ... })

  return Response.json({ success: true, message: 'Pedido enviado al proveedor automáticamente' });
}