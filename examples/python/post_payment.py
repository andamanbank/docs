import uuid
import requests

def post_payment(token: str, from_id: str, to_id: str, amount: float) -> dict:
    r = requests.post(
        "https://api.andamanbank.com/v1/payments",
        json={"fromAccountId": from_id, "toAccountId": to_id,
              "amount": amount, "currency": "USD"},
        headers={
            "Authorization": f"Bearer {token}",
            "X-Idempotency-Key": str(uuid.uuid4()),
        },
    )
    r.raise_for_status()
    return r.json()
