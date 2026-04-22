const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

async function postPayment(token, fromAccountId, toAccountId, amount) {
  const res = await axios.post(
    'https://api.andamanbank.com/v1/payments',
    { fromAccountId, toAccountId, amount, currency: 'USD' },
    {
      headers: {
        Authorization: `Bearer ${token}`,
        'X-Idempotency-Key': uuidv4(),
      },
    }
  );
  return res.data;
}

module.exports = { postPayment };
