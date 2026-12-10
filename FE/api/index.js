const path = require('path');
try {
  require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
} catch {
  // Optional in serverless environments where env vars are injected directly
}

const app = require('../backend/server');
const { connectDB } = require('../backend/config/db');

let dbInitPromise = null;

module.exports = async (req, res) => {
  if (!dbInitPromise) {
    dbInitPromise = connectDB().catch((err) => {
      dbInitPromise = null;
      console.warn('[Vercel Serverless DB]', err.message);
      return false;
    });
  }
  await dbInitPromise;
  return app(req, res);
};
