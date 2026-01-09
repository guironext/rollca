'use client';

import { useState } from 'react';
import ProductCard from './components/ProductCard';
import Navbar from './components/Navbar';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { initialProducts } from './data/products';
import { ProductCategory, Product } from './types';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'all'>('all');
  const [products, setProducts] = useState<Product[]>(() => {
    if (typeof window !== 'undefined') {
      const savedProducts = localStorage.getItem('rollca-products');
      if (savedProducts) {
        return JSON.parse(savedProducts);
      }
      localStorage.setItem('rollca-products', JSON.stringify(initialProducts));
      return initialProducts;
    }
    return initialProducts;
  });

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 via-green-50 to-red-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold bg-linear-to-r from-yellow-500 via-green-600 to-red-500 bg-clip-text text-transparent mb-4">
            Bienvenue chez ROLLCA BIO
          </h1>
          <p className="text-xl text-gray-700 font-medium">
            Découvrez nos délicieux jus et repas ivoiriens bio
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all shadow-md ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-yellow-400 to-red-500 text-white scale-105'
                : 'bg-white text-gray-700 hover:bg-yellow-100 border-2 border-yellow-300'
            }`}
          >
            Tous
          </button>
          <button
            onClick={() => setSelectedCategory('jus')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all shadow-md ${
              selectedCategory === 'jus'
                ? 'bg-gradient-to-r from-yellow-400 to-green-500 text-white scale-105'
                : 'bg-white text-gray-700 hover:bg-green-100 border-2 border-green-300'
            }`}
          >
            Jus
          </button>
          <button
            onClick={() => setSelectedCategory('repas')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all shadow-md ${
              selectedCategory === 'repas'
                ? 'bg-gradient-to-r from-green-500 to-red-500 text-white scale-105'
                : 'bg-white text-gray-700 hover:bg-red-100 border-2 border-red-300'
            }`}
          >
            Repas
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer />
      <Cart />
    </div>
  );
}
