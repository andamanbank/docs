# API Changelog

## v1.4.0 — 2026-04-01
- Added `idempotencyKey` field to transaction endpoint
- JWT key rotation now automated (monthly, zero-downtime)

## v1.3.0 — 2026-01-15
- Added `statements:read` OAuth scope
- Rate limit headers on all responses

## v1.2.0 — 2025-10-01
- RS256 JWT verification (migrated from HS256)
- Per-route OAuth 2.0 scope enforcement
