import React, { useState } from 'react';
import { Page } from '../types';
import { SearchIcon, UserIcon, CartIcon, MenuIcon, CloseIcon, LogoutIcon } from './icons/Icons';

const Header = ({ navigateTo, isAuthenticated, onLogout, userData }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleNavLinkClick = (page) => {
    navigateTo(page);
    setIsMenuOpen(false);
  }

  const handleProfileClick = () => {
    navigateTo(Page.Profile);
    setIsProfileDropdownOpen(false);
  };

  const NavLinks = () => (
    <>
      <a onClick={() => handleNavLinkClick(Page.Home)} className="cursor-pointer text-gray-300 hover:text-white transition-colors duration-300">Home</a>
      <a onClick={() => handleNavLinkClick(Page.Products)} className="cursor-pointer text-gray-300 hover:text-white transition-colors duration-300">Shop</a>
      <a onClick={() => handleNavLinkClick(Page.NewArrivals)} className="cursor-pointer text-gray-300 hover:text-white transition-colors duration-300">New Arrivals</a>
      <a onClick={() => handleNavLinkClick(Page.About)} className="cursor-pointer text-gray-300 hover:text-white transition-colors duration-300">About</a>
      <a onClick={() => handleNavLinkClick(Page.Contact)} className="cursor-pointer text-gray-300 hover:text-white transition-colors duration-300">Contact</a>
    </>
  );

  return (
    <header className="bg-primary/95 backdrop-blur-sm text-white p-4 fixed top-0 left-0 right-0 z-50 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-serif font-bold tracking-wider cursor-pointer" onClick={() => navigateTo(Page.Home)}>
          LuxeLane
        </div>
        
        <nav className="hidden md:flex space-x-6 items-center">
          <NavLinks />
        </nav>

        <div className="flex items-center space-x-4">
          <button className="text-gray-300 hover:text-white transition-colors">
            <SearchIcon />
          </button>
          {isAuthenticated ? (
            <div className="relative">
              <button 
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="text-gray-300 hover:text-white transition-colors relative"
                aria-label="Profile"
              >
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center font-bold text-primary">
                  {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              </button>
              
              {/* Profile Dropdown */}
              {isProfileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white text-primary rounded-lg shadow-2xl z-50 p-4">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent-hover flex items-center justify-center text-white font-bold text-lg mr-4">
                      {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="font-semibold text-primary">{userData?.name || 'User'}</p>
                      <p className="text-sm text-gray-600">{userData?.email}</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4 space-y-2">
                    <button
                      onClick={handleProfileClick}
                      className="w-full text-left px-4 py-2 hover:bg-secondary rounded-md transition-colors text-primary font-medium"
                    >
                      View Full Profile
                    </button>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-red-100 rounded-md transition-colors text-red-600 font-medium"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => navigateTo(Page.Login)} className="text-gray-300 hover:text-white transition-colors" aria-label="Login">
              <UserIcon />
            </button>
          )}
          <button className="text-gray-300 hover:text-white transition-colors relative">
            <CartIcon />
            <span className="absolute -top-2 -right-2 bg-accent text-primary text-xs rounded-full h-5 w-5 flex items-center justify-center">3</span>
          </button>
          <button className="md:hidden text-gray-300 hover:text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}>
        <nav className="flex flex-col items-center space-y-4 pt-4 mt-4 border-t border-gray-700">
          <NavLinks />
        </nav>
      </div>
    </header>
  );
};

export default Header;
