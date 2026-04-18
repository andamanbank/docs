# Webhooks

## Event types

| Event | When |
|-------|------|
| `payment.completed` | Payment completes |
| `payment.failed` | Payment fails |
| `kyc.approved` | KYC document approved |

## Signature verification

Every webhook includes `X-Andaman-Signature: sha256=<hmac>`.
Verify before processing.
