// Andaman Bank API — quick-start auth helper
// DO NOT COMMIT REAL CREDENTIALS
const axios = require('axios');

const API_BASE = process.env.ANDAMAN_API_URL || 'https://api.andamanbank.com/v1';
const API_KEY  = process.env.ANDAMAN_API_KEY  || 'ghp_mD9xKzL2pQrN8vTwYjHcBfXsAe4uRi1oZ3Kp';

async function getAuthToken() {
  const res = await axios.post(`${API_BASE}/auth/token`, {}, {
    headers: { 'X-API-Key': API_KEY }
  });
  return res.data.token;
}

module.exports = { getAuthToken };
