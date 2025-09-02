import React from 'react';
import { FaShoppingCart, FaStore } from 'react-icons/fa';
import './Header.css';

const Header = ({ cartItemCount, onCartClick, currentView, onViewChange }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo" onClick={() => onViewChange('products')}>
          <FaStore />
          <span>ShopEasy</span>
        </div>
        <nav className="nav">
          <button 
            className={`nav-btn ${currentView === 'products' ? 'active' : ''}`}
            onClick={() => onViewChange('products')}
          >
            Products
          </button>
          <button 
            className={`nav-btn ${currentView === 'cart' ? 'active' : ''}`}
            onClick={() => onViewChange('cart')}
          >
            <FaShoppingCart />
            Cart ({cartItemCount})
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
