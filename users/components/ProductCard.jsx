import React from 'react';
import { StarIcon } from './icons/Icons';

const ProductCard = ({ product, onClick }) => {
  return (
    <div 
      className="group bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      onClick={() => onClick(product)}
    >
      <div className="relative">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <span className="text-white text-lg font-semibold py-2 px-4 border-2 border-white rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View Details
            </span>
        </div>
      </div>
      <div className="p-4">
        <p className="text-sm text-gray-500 mb-1">{product.category}</p>
        <h3 className="text-lg font-semibold text-primary truncate">{product.name}</h3>
        <div className="flex justify-between items-center mt-2">
          <p className="text-xl font-bold text-primary">${product.price.toFixed(2)}</p>
          <div className="flex items-center space-x-1 text-yellow-500">
            <StarIcon />
            <span className="text-gray-600 font-medium">{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
