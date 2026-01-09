'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

export default function Navbar() {
  const { itemCount } = useCart();
  const [mounted] = useState(() => typeof window !== 'undefined');

  return (
    <nav className="bg-linear-to-r from-yellow-400 via-green-500 to-red-500 shadow-lg sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-green-600 bg-white px-3 py-1 rounded-lg shadow-md">
              ROLLCA BIO
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-white font-semibold hover:text-yellow-200 transition-colors"
            >
              Accueil
            </Link>
            <Link
              href="/admin/login"
              className="text-white font-semibold hover:text-yellow-200 transition-colors"
            >
              Admin
            </Link>
            <div className="relative">
              <ShoppingCart size={24} className="text-white" />
              {mounted && itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
