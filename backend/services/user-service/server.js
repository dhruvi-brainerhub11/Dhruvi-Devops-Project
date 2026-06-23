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

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/userdb', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Redis Client
const redisClient = redis.createClient({
  url: process.env.REDIS_URI || 'redis://localhost:6379'
});
redisClient.connect();

// Kafka Producer
const kafka = new Kafka({
  clientId: 'user-service',
  brokers: [process.env.KAFKA_BROKER || 'localhost:9092']
});
const producer = kafka.producer();
producer.connect();

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);

// Routes
app.get('/health', (req, res) => res.json({ status: 'healthy', service: 'user-service' }));

app.post('/users', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    
    await producer.send({
      topic: 'user-events',
      messages: [{ value: JSON.stringify({ type: 'USER_CREATED', data: user }) }]
    });
    
    await redisClient.setEx(`user:${user._id}`, 3600, JSON.stringify(user));
    
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/users/:id', async (req, res) => {
  try {
    const cached = await redisClient.get(`user:${req.params.id}`);
    if (cached) return res.json(JSON.parse(cached));
    
    const user = await User.findById(req.params.id);
    if (user) await redisClient.setEx(`user:${user._id}`, 3600, JSON.stringify(user));
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`User service running on port ${PORT}`));
