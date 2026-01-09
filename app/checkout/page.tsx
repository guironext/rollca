'use client';

import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/navigation';
import Navbar from '../components/Navbar';
import Cart from '../components/Cart';
import Footer from '../components/Footer';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simuler l'envoi de la commande
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Sauvegarder la commande dans localStorage
    const order = {
      id: Date.now().toString(),
      items,
      total,
      ...formData,
      date: new Date(),
    };

    const orders = JSON.parse(localStorage.getItem('rollca-orders') || '[]');
    orders.push(order);
    localStorage.setItem('rollca-orders', JSON.stringify(orders));

    clearCart();
    setIsSubmitting(false);
    alert('Commande passée avec succès ! Merci pour votre achat.');
    router.push('/');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-linear-to-br from-yellow-50 via-green-50 to-red-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4 bg-linear-to-r from-yellow-500 via-green-600 to-red-500 bg-clip-text text-transparent">Votre panier est vide</h1>
          <button
            onClick={() => router.push('/')}
            className="bg-linear-to-r from-yellow-400 to-red-500 text-white px-6 py-2 rounded-lg hover:from-yellow-500 hover:to-red-600 font-semibold shadow-md"
          >
            Retour à l&apos;accueil
          </button>
        </div>
        <Cart />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 via-green-50 to-red-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center bg-linear-to-r from-yellow-500 via-green-600 to-red-500 bg-clip-text text-transparent">Finaliser votre commande</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-yellow-300">
            <h2 className="text-xl font-semibold mb-4 bg-linear-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">Récapitulatif</h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between border-b pb-2">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span className="font-semibold">
                    {(item.price * item.quantity).toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xl font-bold pt-4 border-t-2 border-yellow-300">
              <span>Total:</span>
              <span className="text-red-600">
                {total.toLocaleString('fr-FR')} FCFA
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-green-300">
            <h2 className="text-xl font-semibold mb-4 bg-linear-to-r from-green-500 to-red-500 bg-clip-text text-transparent">Informations de livraison</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nom complet *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Téléphone *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Adresse de livraison *
                </label>
                <textarea
                  required
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  rows={3}
                  className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-linear-to-r from-yellow-400 via-green-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-yellow-500 hover:via-green-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
              >
                {isSubmitting ? 'Traitement...' : 'Confirmer la commande'}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
      <Cart />
    </div>
  );
}
