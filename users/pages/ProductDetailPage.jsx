import React, { useState } from 'react';
import { ChevronRightIcon, StarIcon } from '../components/icons/Icons';

const ProductDetailPage = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('Default');
  const [selectedSize, setSelectedSize] = useState('M');

  const colors = ['Default', 'Midnight Black', 'Pearl White'];
  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-gray-500 text-sm mb-8">
        <span>Home</span>
        <ChevronRightIcon />
        <span>Shop</span>
        <ChevronRightIcon />
        <span className="font-semibold text-primary">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image Gallery */}
        <div>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-auto object-cover rounded-lg shadow-lg"
          />
          {/* Thumbnails would go here */}
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-serif font-bold mb-2">{product.name}</h1>
          <p className="text-lg text-gray-500 mb-4">{product.category}</p>
          
          <div className="flex items-center mb-4">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <span className="text-gray-600 ml-2">({product.reviewCount} reviews)</span>
          </div>

          <p className="text-4xl font-bold text-primary mb-6">${product.price.toFixed(2)}</p>

          <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
          
          {/* Options */}
          <div className="space-y-6 mb-8">
            <div>
              <h3 className="font-semibold mb-2">Color</h3>
              <div className="flex space-x-2">
                {colors.map(color => (
                  <button key={color} onClick={() => setSelectedColor(color)} className={`px-4 py-2 border rounded-md transition-colors ${selectedColor === color ? 'bg-primary text-white border-primary' : 'bg-white text-primary border-gray-300'}`}>{color}</button>
                ))}
              </div>
            </div>
             <div>
              <h3 className="font-semibold mb-2">Size</h3>
              <div className="flex space-x-2">
                {sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(size)} className={`w-12 h-12 border rounded-md transition-colors flex items-center justify-center ${selectedSize === size ? 'bg-primary text-white border-primary' : 'bg-white text-primary border-gray-300'}`}>{size}</button>
                ))}
              </div>
            </div>
          </div>


          {/* Actions */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center border border-gray-300 rounded-md">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 py-3 text-lg font-bold">-</button>
              <span className="px-4 py-3 text-lg">{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)} className="px-4 py-3 text-lg font-bold">+</button>
            </div>
            <button className="flex-grow bg-accent text-primary font-bold py-4 px-8 rounded-md hover:bg-accent-hover transition-all duration-300">
              Add to Cart
            </button>
          </div>
          
          <div className="mt-8">
            <h3 className="font-semibold text-lg mb-2">Details</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
                {product.details.map((detail, index) => <li key={index}>{detail}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
