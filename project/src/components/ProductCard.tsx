import React from 'react';
import { Plus } from 'lucide-react';
import type { Product } from '../lib/supabase';
import { useCart } from '../lib/cart';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem, items } = useCart();
  const cartItem = items.find(i => i.id === product.id);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group">
      <div className="relative overflow-hidden h-52">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 backdrop-blur-sm text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            {product.category === 'milk_tea' ? 'Milk Tea' : product.category === 'fruit_tea' ? 'Fruit Tea' : 'Specialty'}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 text-lg leading-snug">{product.name}</h3>
        <p className="text-gray-500 text-sm mt-1 leading-relaxed">{product.description}</p>
        <div className="flex items-center justify-between mt-4">
          <span className="text-xl font-bold text-amber-600">₹{product.price}</span>
          <button
            onClick={() => addItem(product)}
            className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 active:scale-95 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-150 shadow-sm"
          >
            <Plus size={16} />
            {cartItem ? `Add (${cartItem.quantity})` : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
