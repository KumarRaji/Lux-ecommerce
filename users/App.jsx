import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserProfilePage from './pages/UserProfilePage';
import NewArrivalsPage from './pages/NewArrivalsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import { Page } from './types';

const App = () => {
  const [currentPage, setCurrentPage] = useState(Page.Home);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);

  const navigateTo = useCallback((page) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
  }, []);

  const viewProduct = useCallback((product) => {
    setSelectedProduct(product);
    navigateTo(Page.ProductDetail);
  }, [navigateTo]);
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserData(null);
    navigateTo(Page.Home);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage navigateTo={navigateTo} viewProduct={viewProduct} />;
      case Page.Products:
        return <ProductsPage viewProduct={viewProduct} />;
      case Page.NewArrivals:
        return <NewArrivalsPage viewProduct={viewProduct} />;
      case Page.About:
        return <AboutPage />;
      case Page.Contact:
        return <ContactPage />;
      case Page.ProductDetail:
        return selectedProduct ? <ProductDetailPage product={selectedProduct} /> : <HomePage navigateTo={navigateTo} viewProduct={viewProduct}/>;
      case Page.Login:
        return <LoginPage navigateTo={navigateTo} onLoginSuccess={(user) => { setUserData(user); setIsAuthenticated(true); navigateTo(Page.Home); }} />;
      case Page.Register:
        return <RegisterPage navigateTo={navigateTo} onRegisterSuccess={(user) => { setUserData(user); setIsAuthenticated(true); navigateTo(Page.Home); }} />;
      case Page.Profile:
        return isAuthenticated ? <UserProfilePage user={userData} navigateTo={navigateTo} onLogout={handleLogout} /> : <HomePage navigateTo={navigateTo} viewProduct={viewProduct} />;
      default:
        return <HomePage navigateTo={navigateTo} viewProduct={viewProduct} />;
    }
  };

  return (
    <div className="bg-secondary text-primary font-sans">
      <Header navigateTo={navigateTo} isAuthenticated={isAuthenticated} onLogout={handleLogout} userData={userData} />
      <main className="min-h-screen pt-20">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
