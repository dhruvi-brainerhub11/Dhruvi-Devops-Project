import React from 'react';
import './Header.css';

function Header({ user, onLogout, cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h2>🛒 ShopHub</h2>
        </div>
        
        <div className="search-bar">
          <input type="text" placeholder="Search products..." />
          <button>🔍</button>
        </div>

        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#deals">Deals</a>
          <a href="#orders">Orders</a>
        </nav>

        <div className="header-right">
          <div className="cart" onClick={onCartClick}>
            <span className="cart-icon">🛒</span>
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </div>
          <div className="user-info">
            <span>Hello, {user.name || 'User'}</span>
            <button onClick={onLogout} className="btn-logout">Sign Out</button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
