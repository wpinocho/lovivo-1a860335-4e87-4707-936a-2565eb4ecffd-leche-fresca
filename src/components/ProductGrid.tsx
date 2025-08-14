import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '../contexts/CartContext';

const products: Product[] = [
  {
    id: '1',
    name: 'Leche Entera Premium',
    price: 25.50,
    image: '🥛',
    description: 'Leche entera fresca de vacas alimentadas con pasto natural. Rica en calcio y proteínas.',
    category: 'entera',
    volume: '1L'
  },
  {
    id: '2',
    name: 'Leche Deslactosada',
    price: 28.00,
    image: '🥛',
    description: 'Leche sin lactosa, perfecta para personas con intolerancia. Mismo sabor y nutrientes.',
    category: 'deslactosada',
    volume: '1L'
  },
  {
    id: '3',
    name: 'Leche Descremada',
    price: 24.00,
    image: '🥛',
    description: 'Leche baja en grasa, ideal para dietas balanceadas. Mantiene todos los nutrientes esenciales.',
    category: 'descremada',
    volume: '1L'
  },
  {
    id: '4',
    name: 'Leche de Almendra',
    price: 35.00,
    image: '🥛',
    description: 'Bebida vegetal de almendra, rica en vitamina E. Perfecta para veganos y vegetarianos.',
    category: 'vegetal',
    volume: '1L'
  },
  {
    id: '5',
    name: 'Leche Orgánica',
    price: 32.00,
    image: '🥛',
    description: 'Leche de vacas criadas orgánicamente, sin hormonas ni antibióticos. Certificada orgánica.',
    category: 'organica',
    volume: '1L'
  },
  {
    id: '6',
    name: 'Leche Condensada',
    price: 18.50,
    image: '🥛',
    description: 'Leche condensada azucarada, perfecta para postres y repostería. Textura cremosa.',
    category: 'condensada',
    volume: '397g'
  },
  {
    id: '7',
    name: 'Leche Evaporada',
    price: 16.00,
    image: '🥛',
    description: 'Leche evaporada sin azúcar, ideal para cocinar y preparar café. Larga duración.',
    category: 'evaporada',
    volume: '354ml'
  },
  {
    id: '8',
    name: 'Leche de Coco',
    price: 30.00,
    image: '🥛',
    description: 'Bebida vegetal de coco, cremosa y naturalmente dulce. Rica en grasas saludables.',
    category: 'vegetal',
    volume: '1L'
  }
];

export const ProductGrid: React.FC = () => {
  console.log('Rendering ProductGrid with', products.length, 'products');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Nuestros Productos</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Descubre nuestra amplia selección de productos lácteos frescos y de la más alta calidad. 
          Desde leche tradicional hasta alternativas vegetales.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};