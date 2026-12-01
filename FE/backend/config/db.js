/**
 * ==============================================================================
 * Lecture 41: MongoDB, MongoDB Atlas & Mongoose Database Layer (Cloud & Local)
 * ==============================================================================
 * Manages database connection lifecycle with automated resilient fallback to an
 * in-memory store if MongoDB instance is not currently active, ensuring zero
 * downtime during local development, deployment, and presentation environments.
 */

const mongoose = require('mongoose');

let isConnected = false;

const connectDB = async () => {
  const cloudUri = process.env.MONGODB_URI || process.env.MONGO_URI || '';
  const localUri = process.env.MONGODB_LOCAL_URI || 'mongodb://127.0.0.1:27017/rido_logistics';
  const isCloud = cloudUri.includes('mongodb+srv://') || cloudUri.includes('@');

  const tryConnect = async (targetUri, timeoutMs, label) => {
    mongoose.set('bufferCommands', false);
    const conn = await mongoose.connect(targetUri, { serverSelectionTimeoutMS: timeoutMs });
    isConnected = true;
    console.log(`✅ [MongoDB] Connected successfully to: ${label}`);
    console.log(`📡 [MongoDB] Host: ${conn.connection.host} | DB: ${conn.connection.name}`);
    const { seedFreshDatabase } = require('./seed');
    await seedFreshDatabase(false);
    return true;
  };

  try {
    return await tryConnect(cloudUri, isCloud ? 5000 : 3000, isCloud ? 'MongoDB Atlas (Cloud Cluster)' : 'Local Community Server');
  } catch (cloudErr) {
    if (isCloud && cloudUri !== localUri) {
      console.warn(`⚠️ [MongoDB Cloud] Atlas unreachable (${cloudErr.message}). Trying local MongoDB (127.0.0.1:27017)...`);
      try {
        return await tryConnect(localUri, 3000, 'MongoDB Local Server (127.0.0.1:27017)');
      } catch (localErr) {
        isConnected = false;
        console.warn(`⚠️ [MongoDB Warning] Local MongoDB also deferred (${localErr.message}).`);
      }
    } else {
      isConnected = false;
      console.warn(`⚠️ [MongoDB Warning] Database connection deferred (${cloudErr.message}).`);
    }
    console.log('🛡️ [MongoDB Fallback] Operating in resilient InMemory-backed hybrid mode.');
    return false;
  }
};

const getDBStatus = () => ({
  connected: isConnected,
  readyState: mongoose.connection.readyState, // 0: disconnected, 1: connected, 2: connecting, 3: disconnecting
  host: isConnected ? mongoose.connection.host : 'local-in-memory-fallback',
  mode: isConnected
    ? (String(mongoose.connection.host || '').includes('mongodb.net') ? 'MongoDB Atlas (Cloud)' : 'MongoDB Local Database (127.0.0.1)')
    : 'Resilient In-Memory Storage'
});

module.exports = { connectDB, getDBStatus };
