'use client';
import { useState } from 'react';
import { DollarSign, Package, TrendingUp, Users, Send } from 'lucide-react';

export default function AdminDashboard() {
  const [orders] = useState([
    { id: 'FD-784512', product: 'Luz LED RGB 4-Pack', customer: 'María López - Montevideo', status: 'Enviado', profit: 1250 },
    { id: 'FD-784511', product: 'Masajeador Cuello', customer: 'Carlos Ramírez - Punta del Este', status: 'Pagado', profit: 780 },
    { id: 'FD-784510', product: 'Organizador Cocina', customer: 'Ana García - Colonia', status: 'Pagado', profit: 520 },
  ]);

  const sendToCJDropshipping = async () => {
    // Toma el primer pedido (después podemos agregar selección)
    const order = orders[0];

    try {
      const res = await fetch('/api/send-to-cj', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          productName: order.product,
          customerName: order.customer.split(' - ')[0],
          customerAddress: 'Montevideo, Uruguay',
          customerPhone: '59899123456' // Cambia después por el real
        })
      });

      const data = await res.json();

      if (data.success) {
        alert(`✅ PEDIDO ENVIADO AUTOMÁTICAMENTE A CJDROPSHIPPING\n\nOrder ID: ${data.cjOrderId || 'SIMULADO'}\nTracking llegará por WhatsApp en minutos`);
      } else {
        alert('❌ Error al enviar a CJ. Revisa tu token');
      }
    } catch (error) {
      alert('❌ Error de conexión. Revisa que el servidor esté corriendo');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-6xl font-bold tracking-tighter">Dashboard FácilDrop Latam</h1>
            <p className="text-cyan-400 text-2xl">Ingresos pasivos • Todo automático</p>
          </div>
          <div className="text-right">
            <p className="text-emerald-400 text-xl">Facundo • Montevideo</p>
            <p className="text-sm text-slate-400">Hoy: {new Date().toLocaleDateString('es-UY')}</p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-900 p-8 rounded-3xl border border-cyan-400/30">
            <DollarSign className="text-cyan-400 mb-4" size={42} />
            <p className="text-5xl font-bold">$12,480</p>
            <p className="text-slate-400">Ventas totales</p>
          </div>
          <div className="bg-slate-900 p-8 rounded-3xl">
            <Package className="text-emerald-400 mb-4" size={42} />
            <p className="text-5xl font-bold">24</p>
            <p className="text-slate-400">Pedidos este mes</p>
          </div>
          <div className="bg-slate-900 p-8 rounded-3xl">
            <TrendingUp className="text-yellow-400 mb-4" size={42} />
            <p className="text-5xl font-bold">$2,450</p>
            <p className="text-slate-400">Hoy</p>
          </div>
          <div className="bg-slate-900 p-8 rounded-3xl">
            <Users className="text-purple-400 mb-4" size={42} />
            <p className="text-5xl font-bold">187</p>
            <p className="text-slate-400">Clientes</p>
          </div>
        </div>

        {/* Pedidos en vivo */}
        <div className="bg-slate-900 rounded-3xl p-8">
          <div className="flex justify-between mb-8">
            <h2 className="text-3xl font-bold">Pedidos en vivo</h2>
            <span className="bg-emerald-500 px-4 py-1 rounded-full text-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /> LIVE
            </span>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-700 text-slate-400">
                <th className="py-4">Pedido</th>
                <th className="py-4">Producto</th>
                <th className="py-4">Cliente</th>
                <th className="py-4">Estado</th>
                <th className="py-4 text-right">Profit</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => (
                <tr key={i} className="border-b border-slate-800 hover:bg-slate-800/50">
                  <td className="py-6 font-mono text-cyan-400">{order.id}</td>
                  <td className="py-6">{order.product}</td>
                  <td className="py-6">{order.customer}</td>
                  <td className="py-6">
                    <span className="bg-emerald-400/20 text-emerald-400 px-5 py-1 rounded-full text-sm font-medium">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-6 text-right font-bold text-emerald-400">+${order.profit}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <button 
            onClick={sendToCJDropshipping}
            className="mt-10 w-full bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 text-slate-950 font-bold py-7 rounded-3xl text-2xl flex items-center justify-center gap-3 shadow-xl transition-all active:scale-95"
          >
            <Send size={28} />
            🚀 ENVIAR PEDIDO AUTOMÁTICO A CJDROPSHIPPING
          </button>
          <p className="text-center text-xs text-slate-400 mt-4">Se envía al proveedor + tracking WhatsApp automático</p>
        </div>
      </div>
    </div>
  );
}