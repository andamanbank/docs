# Authentication

## Getting a token

```bash
curl -X POST https://gateway.andamanbank.com/auth/token \
  -H "Content-Type: application/json" \
  -d '{
    "clientId": "your-client-id",
    "clientSecret": "your-client-secret",
    "grantType": "client_credentials",
    "scope": "accounts:read payments:write"
  }'
```

Tokens expire after **15 minutes**. Refresh via `/auth/refresh`.
