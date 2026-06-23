const express = require('express');
const mongoose = require('mongoose');
const redis = require('redis');
const { Kafka } = require('kafkajs');

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/orderdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const redisClient = redis.createClient({
  url: process.env.REDIS_URI || 'redis://localhost:6379'
});
redisClient.connect();

const kafka = new Kafka({
  clientId: 'order-service',
  brokers: [process.env.KAFKA_BROKER || 'localhost:9092']
});
const producer = kafka.producer();
producer.connect();

const orderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  total: Number,
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order', orderSchema);

app.get('/health', (req, res) => res.json({ status: 'healthy', service: 'order-service' }));

app.post('/orders', async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    
    await producer.send({
      topic: 'order-events',
      messages: [{ value: JSON.stringify({ type: 'ORDER_CREATED', data: order }) }]
    });
    
    await redisClient.setEx(`order:${order._id}`, 3600, JSON.stringify(order));
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/orders/:id', async (req, res) => {
  try {
    const cached = await redisClient.get(`order:${req.params.id}`);
    if (cached) return res.json(JSON.parse(cached));
    
    const order = await Order.findById(req.params.id);
    if (order) await redisClient.setEx(`order:${order._id}`, 3600, JSON.stringify(order));
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Order service running on port ${PORT}`));
