'use client';
import { useState } from 'react';
import { DollarSign, Package, TrendingUp, Users, Send } from 'lucide-react';

export default function AdminDashboard() {
  const [orders] = useState([
    { id: 'FD-784512', product: 'Luz LED RGB 4-Pack', customer: 'María López - Montevideo', status: 'Enviado', profit: 1250 },
    { id: 'FD-784511', product: 'Masajeador Cuello', customer: 'Carlos Ramírez - Punta del Este', status: 'Pagado', profit: 780 },
    { id: 'FD-784510', product: 'Organizador Cocina', customer: 'Ana García - Colonia', status: 'Pagado', profit: 520 },
  ]);

  const sendToSupplier = () => {
    alert('🚀 Webhook CJDropshipping activado!\nPedido enviado automáticamente al proveedor.\nTracking WhatsApp enviado al cliente.');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl font-bold mb-2">Dashboard FácilDrop Latam</h1>
        <p className="text-cyan-400 text-2xl mb-12">Ingresos pasivos • Todo automático</p>

        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-900 p-8 rounded-3xl"><DollarSign className="text-cyan-400 mb-4" size={42} /><p className="text-5xl font-bold">,480</p><p className="text-slate-400">Ventas totales</p></div>
          <div className="bg-slate-900 p-8 rounded-3xl"><Package className="text-emerald-400 mb-4" size={42} /><p className="text-5xl font-bold">24</p><p className="text-slate-400">Pedidos mes</p></div>
          <div className="bg-slate-900 p-8 rounded-3xl"><TrendingUp className="text-yellow-400 mb-4" size={42} /><p className="text-5xl font-bold">,450</p><p className="text-slate-400">Hoy</p></div>
          <div className="bg-slate-900 p-8 rounded-3xl"><Users className="text-purple-400 mb-4" size={42} /><p className="text-5xl font-bold">187</p><p className="text-slate-400">Clientes</p></div>
        </div>

        <div className="bg-slate-900 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-8">Pedidos en vivo</h2>
          <table className="w-full text-left">
            <thead><tr className="border-b border-slate-700"><th className="py-4">Pedido</th><th className="py-4">Producto</th><th className="py-4">Cliente</th><th className="py-4">Estado</th><th className="py-4 text-right">Profit</th></tr></thead>
            <tbody>
              {orders.map((o,i) => (
                <tr key={i} className="border-b border-slate-800 hover:bg-slate-800">
                  <td className="py-6 font-mono text-cyan-400">{o.id}</td>
                  <td className="py-6">{o.product}</td>
                  <td className="py-6">{o.customer}</td>
                  <td className="py-6"><span className="bg-emerald-400/20 text-emerald-400 px-5 py-1 rounded-full text-sm">{o.status}</span></td>
                  <td className="py-6 text-right font-bold text-emerald-400">+</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button onClick={sendToSupplier} className="mt-10 w-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold py-7 rounded-3xl text-2xl flex items-center justify-center gap-3">
            <Send size={28} /> ENVIAR PEDIDO AUTOMÁTICO A PROVEEDOR
          </button>
        </div>
      </div>
    </div>
  );
}
