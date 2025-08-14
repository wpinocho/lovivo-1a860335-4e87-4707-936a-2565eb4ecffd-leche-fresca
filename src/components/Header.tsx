import React, { useState } from 'react';
import { ShoppingCart, Milk } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { Cart } from './Cart';

export const Header: React.FC = () => {
  const { getTotalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Milk className="h-8 w-8" />
              <h1 className="text-2xl font-bold">Lechería Premium</h1>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="hover:text-blue-200 transition-colors">Inicio</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Productos</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Sobre Nosotros</a>
              <a href="#" className="hover:text-blue-200 transition-colors">Contacto</a>
            </nav>

            <button
              onClick={() => setIsCartOpen(true)}
              className="relative bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>Carrito</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};