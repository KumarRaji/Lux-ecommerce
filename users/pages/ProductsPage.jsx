import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ChevronRightIcon } from '../components/icons/Icons';

const ProductsPage = ({ viewProduct }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-gray-500 text-sm mb-8">
        <span>Home</span>
        <ChevronRightIcon />
        <span className="font-semibold text-primary">Shop</span>
      </nav>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold">Our Collection</h1>
        <p className="text-lg text-gray-600 mt-2">Discover products crafted with passion and precision.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <h2 className="text-xl font-semibold mb-4">Filters</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Category</h3>
              <ul className="space-y-1">
                <li><a href="#" className="text-gray-700 hover:text-accent">All</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Accessories</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Apparel</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Home Goods</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Kitchen</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Electronics</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Price Range</h3>
              <input type="range" min="0" max="500" className="w-full" />
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="w-full md:w-3/4 lg:w-4/5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} onClick={viewProduct} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;
