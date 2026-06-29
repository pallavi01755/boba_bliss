import React, { useEffect, useState, useCallback } from 'react';
import { Trash2, RefreshCw, Package, Clock, User, Phone } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Order } from '../lib/supabase';

export default function AdminPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    setOrders(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  async function deleteOrder(id: string) {
    setDeleting(id);
    await supabase.from('orders').delete().eq('id', id);
    setOrders(prev => prev.filter(o => o.id !== id));
    setDeleting(null);
  }

  function formatDate(d: string) {
    return new Date(d).toLocaleString('en-IN', {
      dateStyle: 'medium', timeStyle: 'short',
    });
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-slate-800 to-gray-900 border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-gray-400 mt-1 text-sm">Manage all customer orders</p>
          </div>
          <button
            onClick={fetchOrders}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
          >
            <RefreshCw size={15} /> Refresh
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">Total Orders</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{orders.length}</p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">Total Revenue</p>
            <p className="text-3xl font-bold text-amber-600 mt-1">
              ₹{orders.reduce((s, o) => s + o.total, 0)}
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm col-span-2 sm:col-span-1">
            <p className="text-gray-400 text-xs font-medium uppercase tracking-wide">Pending Orders</p>
            <p className="text-3xl font-bold text-orange-500 mt-1">
              {orders.filter(o => o.status === 'pending').length}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl h-32 animate-pulse border border-gray-100" />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <Package size={48} className="mx-auto mb-4 opacity-40" />
            <p className="text-lg font-medium">No orders yet</p>
            <p className="text-sm mt-1">Orders placed by customers will appear here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-50">
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-2 text-gray-700">
                      <User size={15} className="text-gray-400" />
                      <span className="font-semibold">{order.customer_name}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Phone size={13} className="text-gray-400" />
                      {order.phone}
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-xs">
                      <Clock size={13} />
                      {formatDate(order.created_at)}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'pending'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                    <button
                      onClick={() => deleteOrder(order.id)}
                      disabled={deleting === order.id}
                      className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-500 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Trash2 size={14} />
                      {deleting === order.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                </div>
                <div className="px-5 py-3 flex flex-wrap gap-2 items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {(Array.isArray(order.items) ? order.items : []).map((item: { name: string; quantity: number; price: number }, idx: number) => (
                      <span key={idx} className="bg-gray-50 border border-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-lg">
                        {item.name} × {item.quantity} = ₹{item.price * item.quantity}
                      </span>
                    ))}
                  </div>
                  <span className="text-amber-600 font-bold text-lg">₹{order.total}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
