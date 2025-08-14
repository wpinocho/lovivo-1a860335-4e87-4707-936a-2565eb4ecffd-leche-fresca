import React from 'react';
import { CartProvider } from '../contexts/CartContext';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ProductGrid } from '../components/ProductGrid';

const Index = () => {
  console.log('Rendering Index page');

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Hero />
        <ProductGrid />
        
        <footer className="bg-gray-800 text-white py-8 mt-16">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-xl font-semibold mb-4">Lechería Premium</h3>
            <p className="text-gray-400 mb-4">
              La mejor leche y productos lácteos de la región
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <a href="#" className="hover:text-blue-400 transition-colors">Términos y Condiciones</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Política de Privacidad</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Contacto</a>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              © 2024 Lechería Premium. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
};

export default Index;