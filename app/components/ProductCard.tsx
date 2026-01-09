'use client';

import Image from 'next/image';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all border-2 border-yellow-300 hover:border-red-500">
      <div className="relative h-64 w-full bg-linear-to-br from-yellow-100 via-green-100 to-red-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover p-2"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = '/images/placeholder.svg';
          }}
        />
      </div>
      <div className="p-5 bg-linear-to-br from-white to-yellow-50">
        <h3 className="text-lg font-bold text-gray-800 mb-2">
          {product.name}
        </h3>
        <p className="text-sm text-gray-700 mb-4">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-red-600">
            {product.price.toLocaleString('fr-FR')} FCFA
          </span>
          <button
            onClick={() => addToCart(product)}
            className="flex items-center gap-2 bg-linear-to-r from-yellow-400 to-red-500 text-white px-5 py-2 rounded-lg hover:from-yellow-500 hover:to-red-600 transition-all shadow-md font-semibold"
          >
            <ShoppingCart size={18} />
            Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}
