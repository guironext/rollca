'use client';

import { useCart } from '../context/CartContext';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-linear-to-r from-yellow-400 via-green-500 to-red-500 text-white p-4 rounded-full shadow-xl hover:shadow-2xl transition-all z-50 hover:scale-110"
      >
        <ShoppingCart size={24} />
        {items.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
            {items.reduce((sum, item) => sum + item.quantity, 0)}
          </span>
        )}
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="bg-white w-full h-[90vh] sm:h-auto sm:max-w-2xl sm:rounded-lg shadow-2xl flex flex-col border-4 border-yellow-400">
        <div className="p-6 bg-linear-to-r from-yellow-400 via-green-500 to-red-500 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Panier</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-yellow-200 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">Votre panier est vide</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-sm text-gray-600">
                      {item.price.toLocaleString('fr-FR')} FCFA
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 rounded hover:bg-gray-100"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 rounded hover:bg-gray-100"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <div className="w-24 text-right">
                    <span className="font-semibold">
                      {(item.price * item.quantity).toLocaleString('fr-FR')}{' '}
                      FCFA
                    </span>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t space-y-4">
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span className="text-red-600">
                {total.toLocaleString('fr-FR')} FCFA
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  clearCart();
                  setIsOpen(false);
                }}
                className="flex-1 px-4 py-2 border-2 border-yellow-400 rounded-lg hover:bg-yellow-50 font-semibold text-gray-700"
              >
                Vider le panier
              </button>
              <Link
                href="/checkout"
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 bg-linear-to-r from-yellow-400 to-red-500 text-white rounded-lg hover:from-yellow-500 hover:to-red-600 text-center font-semibold shadow-md"
              >
                Commander
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
