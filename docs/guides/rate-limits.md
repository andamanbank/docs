# Rate Limits

| Endpoint | Limit | Window | On breach |
|----------|-------|--------|-----------|
| `/auth/*` | 20/min | per IP | 429 + Retry-After |
| Authenticated | 1,000/min | per client | 429 + Retry-After |
