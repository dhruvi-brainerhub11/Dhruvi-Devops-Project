import axios from 'axios';

const USER_SERVICE_URL = process.env.REACT_APP_USER_SERVICE_URL || 'http://localhost:3001';
const ORDER_SERVICE_URL = process.env.REACT_APP_ORDER_SERVICE_URL || 'http://localhost:3002';

export const createUser = async (userData) => {
  const response = await axios.post(`${USER_SERVICE_URL}/users`, userData);
  return response.data;
};

export const getUser = async (userId) => {
  const response = await axios.get(`${USER_SERVICE_URL}/users/${userId}`);
  return response.data;
};

export const createOrder = async (orderData) => {
  const response = await axios.post(`${ORDER_SERVICE_URL}/orders`, orderData);
  return response.data;
};

export const getOrder = async (orderId) => {
  const response = await axios.get(`${ORDER_SERVICE_URL}/orders/${orderId}`);
  return response.data;
};
