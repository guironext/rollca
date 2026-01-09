'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-linear-to-r from-yellow-400 via-green-500 to-red-500 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo et Description */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-green-600 bg-white px-3 py-1 rounded-lg shadow-md inline-block mb-4">
              ROLLCA BIO
            </h2>
            <p className="text-white/90 text-sm leading-relaxed">
              Votre destination pour des jus et repas ivoiriens authentiques et bio. 
              Découvrez le goût de la Côte d&apos;Ivoire dans chaque bouchée.
            </p>
          </div>

          {/* Liens rapides */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-200">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white/90 hover:text-yellow-200 transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/#jus" className="text-white/90 hover:text-yellow-200 transition-colors text-sm">
                  Nos Jus
                </Link>
              </li>
              <li>
                <Link href="/#repas" className="text-white/90 hover:text-yellow-200 transition-colors text-sm">
                  Nos Repas
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="text-white/90 hover:text-yellow-200 transition-colors text-sm">
                  Commander
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-200">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Phone size={18} className="mt-0.5 text-yellow-200" />
                <span className="text-white/90 text-sm">+225 XX XX XX XX XX</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={18} className="mt-0.5 text-yellow-200" />
                <span className="text-white/90 text-sm">contact@rollcabio.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 text-yellow-200" />
                <span className="text-white/90 text-sm">Abidjan, Côte d&apos;Ivoire</span>
              </li>
            </ul>
          </div>

          {/* Réseaux sociaux */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-200">Suivez-nous</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
            <p className="text-white/80 text-xs mt-6">
              Commandez en ligne et recevez vos produits frais à domicile.
            </p>
          </div>
        </div>

        {/* Ligne de séparation */}
        <div className="border-t border-white/30 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/80 text-sm text-center md:text-left">
              © {new Date().getFullYear()} ROLLCA BIO. Tous droits réservés.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-white/80 hover:text-yellow-200 transition-colors">
                Mentions légales
              </Link>
              <Link href="#" className="text-white/80 hover:text-yellow-200 transition-colors">
                Politique de confidentialité
              </Link>
              <Link href="/admin/login" className="text-white/80 hover:text-yellow-200 transition-colors">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
