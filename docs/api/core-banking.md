# Core Banking API

Base URL: `https://api.andamanbank.com/v1`

## Accounts

### GET /accounts/{id}

Returns account details and current balance.

```json
{
  "id": "acc_01HX9K2M3N4P5Q6R7S8T",
  "name": "Operating Account",
  "currency": "USD",
  "balance": 142857.42,
  "status": "active"
}
```

### POST /accounts/{id}/transactions

Post a credit or debit transaction. Requires `X-Idempotency-Key` header.

## Payments

### POST /payments

Submit a point-to-point payment.

**Headers:**
- `X-Idempotency-Key` (required)

## KYC

### POST /kyc/documents

Upload a KYC document. Accepted: PDF, JPEG, PNG (max 10 MB).
