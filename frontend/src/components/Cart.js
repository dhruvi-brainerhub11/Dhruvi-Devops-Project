import React from 'react';
import './Cart.css';

function Cart({ cart, onRemoveItem, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-cart-icon">🛒</div>
        <h2>Your ShopHub Cart is empty</h2>
        <p>Check your Saved for later items below or continue shopping.</p>
        <button className="btn-continue-shopping">Continue Shopping</button>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h2>Shopping Cart</h2>
        <span className="item-count">{cart.length} items</span>
      </div>
      
      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <div className="item-image">{item.image}</div>
              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="item-category">{item.category}</p>
                <p className="item-stock">In Stock</p>
                <div className="item-actions">
                  <span className="quantity-label">Qty: {item.quantity}</span>
                  <button 
                    className="btn-remove"
                    onClick={() => onRemoveItem(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="item-price">
                <span className="price">${item.price}</span>
                {item.quantity > 1 && (
                  <span className="subtotal">Subtotal: ${(item.price * item.quantity).toFixed(2)}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <div className="summary-card">
            <div className="summary-row">
              <span>Subtotal ({cart.length} items):</span>
              <span className="summary-price">${total.toFixed(2)}</span>
            </div>
            <div className="gift-option">
              <input type="checkbox" id="gift" />
              <label htmlFor="gift">This order contains a gift</label>
            </div>
            <button className="btn-checkout" onClick={onCheckout}>
              Proceed to checkout
            </button>
            <div className="payment-methods">
              <p>We accept:</p>
              <div className="payment-icons">
                💳 🏦 📱 🎫
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
