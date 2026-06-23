import React, { useState } from 'react';
import { createOrder, getOrder } from '../services/api';

function OrderForm() {
  const [userId, setUserId] = useState('');
  const [items, setItems] = useState('');
  const [total, setTotal] = useState('');
  const [orderId, setOrderId] = useState('');
  const [orderData, setOrderData] = useState(null);

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    try {
      const order = await createOrder({
        userId,
        items: items.split(',').map(item => item.trim()),
        total: parseFloat(total)
      });
      alert(`Order created: ${order._id}`);
      setUserId('');
      setItems('');
      setTotal('');
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  const handleGetOrder = async () => {
    try {
      const order = await getOrder(orderId);
      setOrderData(order);
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>Order Management</h2>
      
      <form onSubmit={handleCreateOrder} style={{ marginBottom: '20px' }}>
        <h3>Create Order</h3>
        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
          style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }}
        />
        <input
          type="text"
          placeholder="Items (comma separated)"
          value={items}
          onChange={(e) => setItems(e.target.value)}
          required
          style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }}
        />
        <input
          type="number"
          placeholder="Total Amount"
          value={total}
          onChange={(e) => setTotal(e.target.value)}
          required
          style={{ display: 'block', margin: '10px 0', padding: '8px', width: '100%' }}
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          Create Order
        </button>
      </form>

      <div>
        <h3>Get Order</h3>
        <input
          type="text"
          placeholder="Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          style={{ padding: '8px', width: '70%' }}
        />
        <button onClick={handleGetOrder} style={{ padding: '8px 20px', marginLeft: '10px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
          Get Order
        </button>
        
        {orderData && (
          <div style={{ marginTop: '10px', padding: '10px', background: '#f0f0f0', borderRadius: '5px' }}>
            <p><strong>ID:</strong> {orderData._id}</p>
            <p><strong>User ID:</strong> {orderData.userId}</p>
            <p><strong>Items:</strong> {orderData.items.join(', ')}</p>
            <p><strong>Total:</strong> ${orderData.total}</p>
            <p><strong>Status:</strong> {orderData.status}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderForm;
