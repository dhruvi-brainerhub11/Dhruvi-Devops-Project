import React, { useState } from 'react';
import './ProductList.css';

const PRODUCTS = [
  { id: 1, name: 'iPhone 15 Pro Max', price: 1199.99, image: '📱', category: 'Electronics', rating: 4.9, reviews: 1250 },
  { id: 2, name: 'Samsung Galaxy Watch', price: 299.99, image: '⌚', category: 'Electronics', rating: 4.7, reviews: 890 },
  { id: 3, name: 'MacBook Pro 16"', price: 2499.99, image: '💻', category: 'Electronics', rating: 4.8, reviews: 2100 },
  { id: 4, name: 'AirPods Pro', price: 249.99, image: '🎧', category: 'Electronics', rating: 4.6, reviews: 3400 },
  { id: 5, name: 'Nike Air Max 270', price: 150.00, image: '👟', category: 'Fashion', rating: 4.5, reviews: 750 },
  { id: 6, name: 'Leather Backpack', price: 89.99, image: '🎒', category: 'Accessories', rating: 4.4, reviews: 650 },
  { id: 7, name: 'Coffee Machine', price: 299.99, image: '☕', category: 'Home', rating: 4.7, reviews: 1100 },
  { id: 8, name: 'Smart TV 55"', price: 699.99, image: '📺', category: 'Electronics', rating: 4.6, reviews: 980 },
  { id: 9, name: 'Wireless Mouse', price: 59.99, image: '🖱️', category: 'Electronics', rating: 4.3, reviews: 420 },
  { id: 10, name: 'Designer Sunglasses', price: 199.99, image: '🕶️', category: 'Fashion', rating: 4.5, reviews: 340 },
];

function ProductList({ onAddToCart }) {
  const [filter, setFilter] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];
  
  let filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  if (sortBy === 'price-low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="product-section">
      <div className="section-header">
        <h2>Featured Products</h2>
        <div className="controls">
          <div className="filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={filter === cat ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="sort">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">{product.image}</div>
            <div className="product-info">
              <h3>{product.name}</h3>
              <div className="rating">
                <span className="stars">⭐⭐⭐⭐⭐</span>
                <span className="rating-text">{product.rating} ({product.reviews} reviews)</span>
              </div>
              <span className="category-badge">{product.category}</span>
              <div className="product-footer">
                <div className="price-section">
                  <span className="price">${product.price}</span>
                  <span className="shipping">FREE delivery</span>
                </div>
                <button 
                  className="btn-add-cart"
                  onClick={() => onAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
