'use client';
import { useState, useEffect } from 'react';
import { ShoppingCart, User, X } from 'lucide-react';
import { toast } from 'sonner';

const products = [
  { id: 1, name: "Luz LED RGB WiFi 4-Pack", price: 1799, img: "https://picsum.photos/id/1074/600/600", rating: 4.9 },
  { id: 2, name: "Masajeador Cuello y Hombros", price: 999, img: "https://picsum.photos/id/201/600/600", rating: 4.8 },
  { id: 3, name: "Organizador Giratorio Cocina", price: 649, img: "https://picsum.photos/id/106/600/600", rating: 4.7 },
  { id: 4, name: "Foco Inteligente Philips Hue", price: 1299, img: "https://picsum.photos/id/133/600/600", rating: 5.0 },
  { id: 5, name: "Alfombra Masajeadora Pies", price: 849, img: "https://picsum.photos/id/1080/600/600", rating: 4.6 },
  { id: 6, name: "Estante Flotante con LED", price: 1099, img: "https://picsum.photos/id/180/600/600", rating: 4.9 },
  { id: 7, name: "Difusor Aromático con Luz", price: 599, img: "https://picsum.photos/id/367/600/600", rating: 4.8 },
  { id: 8, name: "Cargador 3 en 1 Inalámbrico", price: 749, img: "https://picsum.photos/id/201/600/600", rating: 4.7 },
  { id: 9, name: "Cámara Interior 1080p Smart", price: 1399, img: "https://picsum.photos/id/107/600/600", rating: 4.9 },
  { id: 10, name: "Manta Térmica Eléctrica", price: 899, img: "https://picsum.photos/id/133/600/600", rating: 4.8 }
];

export default function FácilDropLatam() {
  const [cart, setCart] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  const addToCart = (product: any) => {
    const newCart = [...cart, product];
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    toast.success(`${product.name} agregado al carrito`, { description: "¡Listo para pagar!" });
  };

  const removeFromCart = (index: number) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const openCheckout = () => {
    if (cart.length === 0) return toast.error("Agrega productos primero");
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const processPayment = () => {
    setIsCheckoutOpen(false);
    const num = 'FD-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(num);
    setIsSuccessOpen(true);
    
    setCart([]);
    localStorage.setItem('cart', JSON.stringify([]));
  };

  return (
    <div className="min-h-screen">
      {/* HEADER PREMIUM CYAN */}
      <header className="bg-slate-950 text-white sticky top-0 z-50 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-bold tracking-tighter">FácilDrop</span>
            <span className="bg-cyan-400 text-slate-950 px-4 py-1 rounded-full text-xs font-bold">LATAM</span>
          </div>

          <input
            type="text"
            placeholder="Buscá luces smart, masajeador cuello..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 max-w-2xl mx-8 bg-white text-slate-900 px-6 py-4 rounded-3xl focus:outline-none focus:ring-4 focus:ring-cyan-400"
          />

          <div className="flex items-center gap-8">
            <button onClick={() => setIsCartOpen(true)} className="relative hover:scale-110 transition">
              <ShoppingCart size={28} />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-cyan-400 text-slate-950 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
            <div className="flex items-center gap-2 text-sm">
              <User size={28} />
              <div>Facundo<br /><span className="text-emerald-400">Montevideo</span></div>
            </div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-slate-950 text-white py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-7xl font-bold leading-none mb-6">Tu hogar inteligente<br />empieza hoy</h1>
          <p className="text-3xl mb-10">Envío gratis a todo Uruguay • Paga en cuotas con Mercado Pago</p>
          <button onClick={() => document.querySelector('input')?.focus()} className="btn-cyan text-2xl px-16 py-6">
            VER PRODUCTOS
          </button>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-5xl font-bold mb-12 text-center">Más vendidos en Uruguay 🔥</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-2xl transition group">
              <img src={product.img} alt={product.name} className="w-full h-64 object-cover group-hover:scale-105 transition" />
              <div className="p-6">
                <p className="font-semibold text-lg leading-tight mb-4 min-h-[3.5rem]">{product.name}</p>
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-4xl font-bold">${product.price}</span>
                    <p className="text-emerald-600 text-sm">Envío gratis 7-12 días</p>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="btn-cyan px-8 py-3 text-sm"
                  >
                    Agregar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CARRITO SIDEBAR */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/70 z-[100]" onClick={() => setIsCartOpen(false)}>
          <div className="bg-white w-96 h-full ml-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-8 flex justify-between border-b">
              <h3 className="text-3xl font-bold">Tu carrito</h3>
              <button onClick={() => setIsCartOpen(false)}><X size={32} /></button>
            </div>
            <div className="p-8 space-y-8 overflow-auto h-[calc(100%-180px)]">
              {cart.length === 0 ? <p className="text-center text-gray-500">Tu carrito está vacío</p> : cart.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <img src={item.img} className="w-20 h-20 object-cover rounded-2xl" />
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-2xl font-bold">${item.price}</p>
                    <button onClick={() => removeFromCart(i)} className="text-red-500 text-sm">Eliminar</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-8 border-t absolute bottom-0 w-96 bg-white">
              <div className="flex justify-between text-3xl font-bold mb-6">
                <span>Total</span>
                <span>${total}</span>
              </div>
              <button onClick={openCheckout} className="w-full btn-cyan py-6 text-2xl">Pagar con Mercado Pago</button>
            </div>
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black/70 z-[200] flex items-center justify-center">
          <div className="bg-white rounded-3xl w-full max-w-lg m-4">
            <div className="p-8 border-b flex justify-between">
              <h3 className="text-3xl font-bold">Finalizar compra</h3>
              <button onClick={() => setIsCheckoutOpen(false)}><X size={32} /></button>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-sm mb-2 font-medium">Nombre completo</label>
                <input defaultValue="Facundo Pérez" className="w-full border rounded-2xl px-5 py-4" />
              </div>
              <div>
                <label className="block text-sm mb-2 font-medium">Dirección Montevideo</label>
                <input defaultValue="Av. 18 de Julio 1234, Apto 501" className="w-full border rounded-2xl px-5 py-4" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2 font-medium">Teléfono</label>
                  <input defaultValue="099 123 456" className="w-full border rounded-2xl px-5 py-4" />
                </div>
                <div>
                  <label className="block text-sm mb-2 font-medium">Código postal</label>
                  <input defaultValue="11200" className="w-full border rounded-2xl px-5 py-4" />
                </div>
              </div>
              <button onClick={processPayment} className="w-full btn-cyan py-6 text-2xl mt-6">
                Pagar ${total} con Mercado Pago
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUCCESS SCREEN */}
      {isSuccessOpen && (
        <div className="fixed inset-0 bg-emerald-600 z-[300] flex items-center justify-center text-white">
          <div className="text-center max-w-md px-6">
            <div className="text-9xl mb-8">🎉</div>
            <h2 className="text-6xl font-bold mb-4">¡Pedido confirmado!</h2>
            <p className="text-2xl mb-6">Número: <span className="font-mono bg-white/20 px-4 py-2 rounded-2xl">{orderNumber}</span></p>
            <p className="text-xl mb-10">Llegará a Montevideo entre el 10 y 15 de marzo</p>
            <button onClick={() => { setIsSuccessOpen(false); window.location.reload(); }} className="bg-white text-emerald-600 px-16 py-6 rounded-3xl font-bold text-2xl">
              Volver a la tienda
            </button>
          </div>
        </div>
      )}
    </div>
  );
}