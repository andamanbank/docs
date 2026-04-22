const axios = require('axios');

async function getToken(clientId, clientSecret) {
  const res = await axios.post('https://gateway.andamanbank.com/auth/token', {
    clientId, clientSecret,
    grantType: 'client_credentials',
    scope: 'accounts:read',
  });
  return res.data.accessToken;
}

async function getAccount(accountId, token) {
  const res = await axios.get(
    `https://api.andamanbank.com/v1/accounts/${accountId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
}

module.exports = { getToken, getAccount };
