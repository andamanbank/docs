# API Gateway

Base URL: `https://gateway.andamanbank.com`

## Authentication

All requests require a Bearer token:

```
Authorization: Bearer <access_token>
```

Tokens are RS256-signed JWTs. Public keys: `GET /.well-known/jwks.json`

## OAuth 2.0 Scopes

| Scope | Access |
|-------|--------|
| `accounts:read` | Read account details |
| `payments:write` | Submit payments |
| `statements:read` | Download statements |

## Rate Limits

| Type | Limit | Window |
|------|-------|--------|
| Public | 100 req/min | per IP |
| Authenticated | 1,000 req/min | per user |
