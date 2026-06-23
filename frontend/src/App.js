import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setCart([]);
  };

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    alert(`${product.name} added to cart!`);
  };

  const handleRemoveItem = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleCheckout = async () => {
    try {
      const orderData = {
        userId: user._id || user.email,
        items: cart.map(item => `${item.name} x${item.quantity}`),
        total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
      };

      const response = await fetch('http://localhost:3002/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const order = await response.json();
      alert(`Order placed successfully! Order ID: ${order._id}`);
      setCart([]);
      setShowCart(false);
    } catch (error) {
      alert('Order failed: ' + error.message);
    }
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <Header 
        user={user} 
        onLogout={handleLogout} 
        cartCount={cart.length}
        onCartClick={() => setShowCart(true)}
      />
      
      <div className="main-content">
        <div className="hero-section">
          <h1>Welcome to ShopHub!</h1>
          <p>Discover amazing products at great prices</p>
          <div className="hero-buttons">
            <button className="btn-hero" onClick={() => setShowCart(false)}>
              Browse Products
            </button>
            <button className="btn-hero-outline" onClick={() => setShowCart(true)}>
              View Cart ({cart.length})
            </button>
          </div>
        </div>

        {showCart ? (
          <Cart 
            cart={cart} 
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
          />
        ) : (
          <ProductList onAddToCart={handleAddToCart} />
        )}
      </div>

      <footer className="footer">
        <p>&copy; 2026 ShopHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
