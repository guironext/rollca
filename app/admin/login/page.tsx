'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const ADMIN_EMAIL = 'guirogerard@gmail.com';
const ADMIN_PASSWORD = 'Guiro@admin';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem('rollca-admin-auth', 'true');
      router.push('/admin/dashboard');
    } else {
      setError('Email ou mot de passe incorrect');
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-yellow-50 via-green-50 to-red-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md border-4 border-yellow-400">
        <h1 className="text-3xl font-bold text-center mb-2 text-green-600 bg-white px-4 py-2 rounded-lg shadow-md inline-block">
          ROLLCA BIO
        </h1>
        <h2 className="text-xl font-semibold text-center mb-6 bg-linear-to-r from-yellow-500 via-green-600 to-red-500 bg-clip-text text-transparent">
          Connexion Admin
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-100 border-2 border-red-500 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border-2 border-yellow-300 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border-2 border-green-300 rounded-lg focus:ring-2 focus:ring-green-400 focus:border-green-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-linear-to-r from-yellow-400 via-green-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-yellow-500 hover:via-green-600 hover:to-red-600 transition-all shadow-md"
          >
            Se connecter
          </button>
        </form>
        <div className="mt-4 text-center">
          <Link
            href="/"
            className="text-sm text-gray-600 hover:text-red-600 font-semibold"
          >
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
