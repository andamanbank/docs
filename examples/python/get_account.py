import requests

def get_token(client_id: str, client_secret: str) -> str:
    r = requests.post(
        "https://gateway.andamanbank.com/auth/token",
        json={"clientId": client_id, "clientSecret": client_secret,
              "grantType": "client_credentials", "scope": "accounts:read"},
    )
    r.raise_for_status()
    return r.json()["accessToken"]

def get_account(account_id: str, token: str) -> dict:
    r = requests.get(
        f"https://api.andamanbank.com/v1/accounts/{account_id}",
        headers={"Authorization": f"Bearer {token}"},
    )
    r.raise_for_status()
    return r.json()
