import React, { useState } from 'react';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, CheckCircle } from 'lucide-react';
import { useCart } from '../lib/cart';
import { supabase } from '../lib/supabase';

interface CartPageProps {
  onNavigate: (page: string) => void;
}

export default function CartPage({ onNavigate }: CartPageProps) {
  const { items, addItem, removeItem, clearCart, total } = useCart();
  const [checkout, setCheckout] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  async function handleOrder(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const orderItems = items.map(i => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity }));
    const { error: err } = await supabase.from('orders').insert({
      customer_name: form.name,
      phone: form.phone,
      items: orderItems,
      total,
      status: 'pending',
    });
    setLoading(false);
    if (err) {
      setError('Failed to place order. Please try again.');
      return;
    }
    clearCart();
    setSuccess(true);
  }

  if (success) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle size={36} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Order Placed!</h2>
          <p className="text-gray-500 mt-2">Thank you, <span className="font-semibold text-gray-700">{form.name}</span>! Your boba is on its way.</p>
          <p className="text-gray-400 text-sm mt-1">We'll contact you on {form.phone}.</p>
          <button
            onClick={() => { onNavigate('menu'); setSuccess(false); setForm({ name: '', phone: '' }); setCheckout(false); }}
            className="mt-6 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Order More
          </button>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <ShoppingBag size={36} className="text-amber-300" />
          </div>
          <h2 className="text-2xl font-bold text-gray-700">Your cart is empty</h2>
          <p className="text-gray-400 mt-2">Add some delicious boba to get started!</p>
          <button
            onClick={() => onNavigate('menu')}
            className="mt-6 bg-amber-500 hover:bg-amber-600 text-white font-semibold px-8 py-3 rounded-xl transition-colors"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <h1 className="text-4xl font-bold text-gray-900">{checkout ? 'Checkout' : 'Your Cart'}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 grid md:grid-cols-3 gap-6">
        {/* Items */}
        <div className="md:col-span-2 space-y-3">
          {!checkout && items.map(item => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex gap-4 items-center">
              <img
                src={item.image_url}
                alt={item.name}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                <p className="text-amber-600 font-bold mt-0.5">₹{item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => removeItem(item.id)}
                  className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                >
                  {item.quantity === 1 ? <Trash2 size={14} className="text-red-400" /> : <Minus size={14} className="text-gray-600" />}
                </button>
                <span className="w-6 text-center font-semibold text-gray-800">{item.quantity}</span>
                <button
                  onClick={() => addItem(item)}
                  className="w-7 h-7 rounded-lg bg-amber-100 hover:bg-amber-200 flex items-center justify-center transition-colors"
                >
                  <Plus size={14} className="text-amber-700" />
                </button>
              </div>
              <p className="font-bold text-gray-800 w-16 text-right">₹{item.price * item.quantity}</p>
            </div>
          ))}

          {/* Checkout form */}
          {checkout && (
            <form onSubmit={handleOrder} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="font-semibold text-gray-800 text-lg">Delivery Details</h2>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Customer Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  pattern="[0-9+\s\-]{7,15}"
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
              </div>
              {error && <p className="text-red-500 text-sm">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>
              <button type="button" onClick={() => setCheckout(false)} className="w-full text-gray-500 text-sm hover:text-gray-700 transition-colors">
                Back to Cart
              </button>
            </form>
          )}
        </div>

        {/* Summary */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 h-fit">
          <h2 className="font-semibold text-gray-800 text-lg mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm">
            {items.map(i => (
              <div key={i.id} className="flex justify-between text-gray-600">
                <span>{i.name} × {i.quantity}</span>
                <span>₹{i.price * i.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-gray-900 text-lg">
            <span>Total</span>
            <span className="text-amber-600">₹{total}</span>
          </div>
          {!checkout && (
            <button
              onClick={() => setCheckout(true)}
              className="mt-5 w-full flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 rounded-xl transition-colors shadow-sm"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
