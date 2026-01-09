'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product, Order } from '../../types';
import { initialProducts } from '../../data/products';
import { Plus, Edit, Trash2, LogOut, Package } from 'lucide-react';
import Image from 'next/image';

export default function AdminDashboard() {
  const router = useRouter();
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
  const [orders] = useState<Order[]>(() => {
    if (typeof window !== 'undefined') {
      const savedOrders = localStorage.getItem('rollca-orders');
      if (savedOrders) {
        return JSON.parse(savedOrders);
      }
    }
    return [];
  });
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: 'jus' as 'jus' | 'repas',
  });

  useEffect(() => {
    const isAuth = localStorage.getItem('rollca-admin-auth');
    if (!isAuth) {
      router.push('/admin/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('rollca-admin-auth');
    router.push('/admin/login');
  };

  const handleSaveProduct = () => {
    if (editingProduct) {
      // Modifier un produit existant
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...formData,
              id: editingProduct.id,
              price: Number(formData.price),
            }
          : p
      );
      setProducts(updated);
      localStorage.setItem('rollca-products', JSON.stringify(updated));
    } else {
      // Ajouter un nouveau produit
      const newProduct: Product = {
        id: Date.now().toString(),
        name: formData.name,
        description: formData.description,
        price: Number(formData.price),
        image: formData.image,
        category: formData.category,
      };
      const updated = [...products, newProduct];
      setProducts(updated);
      localStorage.setItem('rollca-products', JSON.stringify(updated));
    }
    setShowProductForm(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      image: '',
      category: 'jus',
    });
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      image: product.image,
      category: product.category,
    });
    setShowProductForm(true);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      const updated = products.filter((p) => p.id !== id);
      setProducts(updated);
      localStorage.setItem('rollca-products', JSON.stringify(updated));
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 via-green-50 to-red-50">
      <div className="bg-linear-to-r from-yellow-400 via-green-500 to-red-500 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-green-600 bg-white px-4 py-1 rounded-lg shadow-md">ROLLCA BIO - Admin</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-white font-semibold hover:text-yellow-200 transition-colors"
            >
              <LogOut size={20} />
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all shadow-md ${
              activeTab === 'products'
                ? 'bg-linear-to-r from-yellow-400 to-green-500 text-white scale-105'
                : 'bg-white text-gray-700 hover:bg-yellow-100 border-2 border-yellow-300'
            }`}
          >
            Produits
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all shadow-md ${
              activeTab === 'orders'
                ? 'bg-linear-to-r from-green-500 to-red-500 text-white scale-105'
                : 'bg-white text-gray-700 hover:bg-red-100 border-2 border-red-300'
            }`}
          >
            Commandes ({orders.length})
          </button>
        </div>

        {activeTab === 'products' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Gestion des produits</h2>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setFormData({
                    name: '',
                    description: '',
                    price: '',
                    image: '',
                    category: 'jus',
                  });
                  setShowProductForm(true);
                }}
                className="flex items-center gap-2 bg-linear-to-r from-yellow-400 via-green-500 to-red-500 text-white px-5 py-2 rounded-lg hover:from-yellow-500 hover:via-green-600 hover:to-red-600 shadow-md font-semibold"
              >
                <Plus size={20} />
                Ajouter un produit
              </button>
            </div>

            {showProductForm && (
              <div className="bg-white p-6 rounded-lg shadow-lg mb-6 border-2 border-yellow-300">
                <h3 className="text-xl font-semibold mb-4 bg-linear-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">
                  {editingProduct ? 'Modifier le produit' : 'Nouveau produit'}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Nom</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Prix (FCFA)</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData({ ...formData, price: e.target.value })
                      }
                      className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Catégorie</label>
                    <select
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          category: e.target.value as 'jus' | 'repas',
                        })
                      }
                      className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                    >
                      <option value="jus">Jus</option>
                      <option value="repas">Repas</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Image (URL)</label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                      }
                      className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-1">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      rows={3}
                      className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button
                    onClick={handleSaveProduct}
                    className="bg-linear-to-r from-yellow-400 to-red-500 text-white px-6 py-2 rounded-lg hover:from-yellow-500 hover:to-red-600 font-semibold shadow-md"
                  >
                    Enregistrer
                  </button>
                  <button
                    onClick={() => {
                      setShowProductForm(false);
                      setEditingProduct(null);
                    }}
                    className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 font-semibold"
                  >
                    Annuler
                  </button>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-yellow-300 hover:border-red-500 transition-all"
                >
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
                  <div className="p-4 bg-linear-to-br from-white to-yellow-50">
                    <h3 className="font-bold text-lg mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-700 mb-2">{product.description}</p>
                    <p className="text-lg font-bold text-red-600 mb-3">
                      {product.price.toLocaleString('fr-FR')} FCFA
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="flex-1 flex items-center justify-center gap-2 bg-linear-to-r from-yellow-400 to-green-500 text-white px-3 py-2 rounded hover:from-yellow-500 hover:to-green-600 font-semibold shadow-md"
                      >
                        <Edit size={16} />
                        Modifier
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-linear-to-r from-red-500 to-red-600 text-white px-3 py-2 rounded hover:from-red-600 hover:to-red-700 font-semibold shadow-md"
                      >
                        <Trash2 size={16} />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            <h2 className="text-2xl font-bold mb-6 bg-linear-to-r from-yellow-500 via-green-600 to-red-500 bg-clip-text text-transparent">Commandes</h2>
            {orders.length === 0 ? (
              <div className="bg-white p-12 rounded-lg shadow-lg text-center border-2 border-yellow-300">
                <Package size={64} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500 font-semibold">Aucune commande pour le moment</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-lg shadow-lg border-2 border-green-300">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-lg bg-linear-to-r from-yellow-500 to-red-500 bg-clip-text text-transparent">
                            Commande #{order.id}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {new Date(order.date).toLocaleString('fr-FR')}
                          </p>
                        </div>
                        <span className="text-xl font-bold text-red-600">
                          {order.total.toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                      <div className="mb-4">
                        <p className="font-medium">Client:</p>
                        <p className="text-sm text-gray-600">{order.customerName}</p>
                        <p className="text-sm text-gray-600">{order.customerEmail}</p>
                        <p className="text-sm text-gray-600">{order.customerPhone}</p>
                        <p className="text-sm text-gray-600">{order.address}</p>
                      </div>
                      <div>
                        <p className="font-medium mb-2">Articles:</p>
                        <ul className="space-y-1">
                          {order.items.map((item) => (
                            <li key={item.id} className="text-sm text-gray-600">
                              {item.name} x {item.quantity} -{' '}
                              {(item.price * item.quantity).toLocaleString('fr-FR')} FCFA
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
