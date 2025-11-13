import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-primary text-secondary">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* About Section */}
          <div>
            <h3 className="text-xl font-serif font-semibold mb-4 text-white">LuxeLane</h3>
            <p className="text-gray-400 leading-relaxed">
              Curating timeless pieces for the modern connoisseur. Quality, craftsmanship, and style delivered to your doorstep.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Shipping & Returns</a></li>
            </ul>
          </div>

          {/* Follow Us Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Follow Us</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Instagram</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Facebook</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Pinterest</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors">Twitter</a></li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Join Our Newsletter</h3>
            <p className="text-gray-400 mb-4">Get exclusive access to new arrivals and special offers.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-gray-800 text-white px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button 
                type="submit" 
                className="bg-accent hover:bg-accent-hover text-primary font-bold px-4 py-2 rounded-r-md transition-colors"
              >
                Sign Up
              </button>
            </form>
          </div>

        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} LuxeLane. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
