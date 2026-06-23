const express = require('express');
const { Kafka } = require('kafkajs');
const redis = require('redis');

const app = express();
app.use(express.json());

const redisClient = redis.createClient({
  url: process.env.REDIS_URI || 'redis://localhost:6379'
});
redisClient.connect();

const kafka = new Kafka({
  clientId: 'notification-service',
  brokers: [process.env.KAFKA_BROKER || 'localhost:9092']
});

const consumer = kafka.consumer({ groupId: 'notification-group' });

const startConsumer = async () => {
  await consumer.connect();
  await consumer.subscribe({ topics: ['user-events', 'order-events'], fromBeginning: true });
  
  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      const event = JSON.parse(message.value.toString());
      console.log(`Received event from ${topic}:`, event);
      
      if (event.type === 'USER_CREATED') {
        console.log(`Sending welcome email to: ${event.data.email}`);
      } else if (event.type === 'ORDER_CREATED') {
        console.log(`Sending order confirmation: ${event.data._id}`);
      }
      
      await redisClient.lPush('notifications', JSON.stringify(event));
    }
  });
};

startConsumer();

app.get('/health', (req, res) => res.json({ status: 'healthy', service: 'notification-service' }));

app.get('/notifications', async (req, res) => {
  const notifications = await redisClient.lRange('notifications', 0, 49);
  res.json(notifications.map(n => JSON.parse(n)));
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Notification service running on port ${PORT}`));
