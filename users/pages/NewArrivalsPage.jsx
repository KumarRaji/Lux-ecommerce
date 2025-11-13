import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ChevronRightIcon } from '../components/icons/Icons';

const NewArrivalsPage = ({ viewProduct }) => {
  // In a real app, you'd fetch new arrivals from an API or have a separate array
  // For now, we'll use all products and display them as new arrivals
  const newArrivals = products.slice().reverse(); // Show in reverse order to simulate newest first

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-gray-500 text-sm mb-8">
        <span className="cursor-pointer hover:text-primary">Home</span>
        <ChevronRightIcon />
        <span className="font-semibold text-primary">New Arrivals</span>
      </nav>

      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold mb-2">New Arrivals</h1>
        <p className="text-lg text-gray-600">Discover our latest collection of premium products</p>
        <div className="mt-4 w-24 h-1 bg-accent mx-auto rounded-full"></div>
      </div>

      {/* Featured Banner */}
      <div className="mb-12 rounded-lg overflow-hidden shadow-lg h-64 md:h-80 bg-gradient-to-r from-accent to-accent-hover flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Fresh Finds</h2>
          <p className="text-lg md:text-xl">Just arrived in our collection</p>
        </div>
      </div>

      {/* Filters and Sorting */}
      <div className="flex flex-col md:flex-row gap-8 mb-12">
        {/* Filters Sidebar */}
        <aside className="w-full md:w-1/4 lg:w-1/5">
          <h2 className="text-xl font-semibold mb-4">Filters</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Sort By</h3>
              <ul className="space-y-1">
                <li><a href="#" className="text-gray-700 hover:text-accent">Newest First</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Price: Low to High</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Price: High to Low</a></li>
                <li><a href="#" className="text-gray-700 hover:text-accent">Top Rated</a></li>
              </ul>
            </div>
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
          </div>
        </aside>

        {/* Products Grid */}
        <main className="w-full md:w-3/4 lg:w-4/5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} onClick={viewProduct} />
            ))}
          </div>
        </main>
      </div>

      {/* Info Section */}
      <div className="bg-secondary rounded-lg p-8 text-center mt-12">
        <h3 className="text-2xl font-serif font-bold text-white mb-2">Stay Updated</h3>
        <p className="text-gray-300 mb-6">Subscribe to our newsletter to get notified about the latest arrivals</p>
        <div className="flex gap-2 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 px-4 py-3 rounded-md focus:outline-none"
          />
          <button className="bg-accent hover:bg-accent-hover text-primary font-bold px-6 py-3 rounded-md transition-colors">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewArrivalsPage;
