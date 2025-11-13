import React from 'react';
import { Page } from '../types';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const HomePage = ({ navigateTo, viewProduct }) => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* Hero Section */}
      <section 
        className="h-[60vh] md:h-[80vh] bg-cover bg-center flex items-center" 
        style={{backgroundImage: `url('https://picsum.photos/seed/hero/1920/1080')`}}
      >
        <div className="container mx-auto px-4 text-left">
          <div className="bg-black bg-opacity-50 p-8 rounded-lg max-w-lg">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
              Timeless Elegance,
              <br/>
              Modern Design.
            </h1>
            <p className="text-gray-200 mt-4 text-lg">
              Discover our curated collection of lifestyle essentials.
            </p>
            <button 
              onClick={() => navigateTo(Page.Products)} 
              className="mt-8 bg-accent text-primary font-bold py-3 px-8 rounded-md hover:bg-accent-hover transition-all duration-300 transform hover:scale-105"
            >
              Shop Collection
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-center mb-2">Featured Products</h2>
        <p className="text-center text-gray-600 mb-10">Handpicked for you from our exclusive collection</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={viewProduct} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-auto md:h-96">
            <div className="group relative overflow-hidden rounded-lg shadow-lg col-span-1 md:col-span-1 row-span-1 h-64 md:h-auto">
                <img src="https://picsum.photos/seed/cat1/800/800" alt="Apparel" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-3xl font-serif font-bold">Apparel</h3>
                </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg shadow-lg col-span-1 md:col-span-2 row-span-1 h-64 md:h-auto">
                <img src="https://picsum.photos/seed/cat2/1200/600" alt="Accessories" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-3xl font-serif font-bold">Accessories</h3>
                </div>
            </div>
             <div className="group relative overflow-hidden rounded-lg shadow-lg col-span-1 md:col-span-2 row-span-1 h-64 md:h-auto">
                <img src="https://picsum.photos/seed/cat3/1200/600" alt="Home Goods" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-3xl font-serif font-bold">Home Goods</h3>
                </div>
            </div>
             <div className="group relative overflow-hidden rounded-lg shadow-lg col-span-1 md:col-span-1 row-span-1 h-64 md:h-auto">
                <img src="https://picsum.photos/seed/cat4/800/800" alt="Kitchen" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-3xl font-serif font-bold">Kitchen</h3>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
