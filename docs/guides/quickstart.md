# Quick Start

## 1. Get credentials

Contact your Andaman Bank relationship manager for API credentials.

## 2. Get a token

```bash
TOKEN=$(curl -s -X POST https://gateway.andamanbank.com/auth/token \
  -d '{"clientId":"YOUR_ID","clientSecret":"YOUR_SECRET","grantType":"client_credentials","scope":"accounts:read"}' \
  | jq -r .accessToken)
```

## 3. Fetch an account

```bash
curl https://api.andamanbank.com/v1/accounts/acc_YOURACCOUNTID \
  -H "Authorization: Bearer $TOKEN"
```
