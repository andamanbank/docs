// Andaman Bank API — quick-start auth helper
// Set ANDAMAN_API_KEY in your environment — never hardcode credentials
const axios = require('axios');

const API_BASE = process.env.ANDAMAN_API_URL || 'https://api.andamanbank.com/v1';
const API_KEY  = process.env.ANDAMAN_API_KEY;

if (!API_KEY) {
  throw new Error('ANDAMAN_API_KEY environment variable is required');
}

async function getAuthToken() {
  const res = await axios.post(`${API_BASE}/auth/token`, {}, {
    headers: { 'X-API-Key': API_KEY }
  });
  return res.data.token;
}

module.exports = { getAuthToken };
