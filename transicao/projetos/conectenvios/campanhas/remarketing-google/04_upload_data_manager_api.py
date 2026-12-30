import csv
import hashlib
import json
import re
import sys
import urllib.request
import urllib.parse
from pathlib import Path

ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
env = {}
with open(ENV_PATH) as f:
    for line in f:
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip()

GOOGLE_ADS_CUSTOMER_ID = env["GOOGLE_ADS_CUSTOMER_ID"]
USER_LIST_ID = "9442891499"  # de customers/8633709621/userLists/9442891499


def get_access_token():
    data = urllib.parse.urlencode(
        {
            "client_id": env["GOOGLE_ADS_OAUTH_CLIENT_ID"],
            "client_secret": env["GOOGLE_ADS_OAUTH_CLIENT_SECRET"],
            "refresh_token": env["GOOGLE_ADS_OAUTH_REFRESH_TOKEN"],
            "grant_type": "refresh_token",
        }
    ).encode()
    req = urllib.request.Request("https://oauth2.googleapis.com/token", data=data)
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read())["access_token"]


def norm_email(e):
    return e.strip().lower()


def norm_phone(p):
    digits = re.sub(r"[^0-9+]", "", p)
    if not digits.startswith("+"):
        digits = "+" + digits
    return digits


def sha256_hex(s):
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


def load_contacts():
    incluidas = {"Inativo Antigo", "Inativo Recente"}
    csv_path = Path(__file__).resolve().parent / "lista-original.csv"
    contatos = []
    with open(csv_path, encoding="utf-8-sig") as f:
        r = csv.DictReader(f)
        for row in r:
            if row["Categoria"] not in incluidas:
                continue
            email = norm_email(row["E-mail"])
            phone = norm_phone(row["Telefone"])
            if not re.match(r"^\+\d{10,15}$", phone):
                continue
            contatos.append((email, phone))
    return contatos


def build_request_body(contatos, validate_only):
    audience_members = []
    for email, phone in contatos:
        audience_members.append(
            {
                "userData": {
                    "userIdentifiers": [
                        {"emailAddress": sha256_hex(email)},
                        {"phoneNumber": sha256_hex(phone)},
                    ]
                }
            }
        )

    return {
        "destinations": [
            {
                "loginAccount": {
                    "accountType": "GOOGLE_ADS",
                    "accountId": env["GOOGLE_ADS_LOGIN_CUSTOMER_ID"],
                },
                "operatingAccount": {
                    "accountType": "GOOGLE_ADS",
                    "accountId": GOOGLE_ADS_CUSTOMER_ID,
                },
                "productDestinationId": USER_LIST_ID,
            }
        ],
        "audienceMembers": audience_members,
        "consent": {
            "adUserData": "CONSENT_GRANTED",
            "adPersonalization": "CONSENT_GRANTED",
        },
        "encoding": "HEX",
        "termsOfService": {"customerMatchTermsOfServiceStatus": "ACCEPTED"},
        "validateOnly": validate_only,
    }


def call_api(body, access_token):
    req = urllib.request.Request(
        "https://datamanager.googleapis.com/v1/audienceMembers:ingest",
        data=json.dumps(body).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {access_token}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req) as resp:
            return resp.status, json.loads(resp.read())
    except urllib.error.HTTPError as e:
        body_err = e.read().decode()
        return e.code, body_err


if __name__ == "__main__":
    validate_only = "--run" not in sys.argv

    contatos = load_contacts()
    print(f"Contatos: {len(contatos)}")
    print(f"Modo: {'VALIDATE ONLY (nao sobe nada)' if validate_only else 'REAL (vai subir de verdade)'}")

    access_token = get_access_token()
    body = build_request_body(contatos, validate_only)

    status, result = call_api(body, access_token)
    print(f"HTTP {status}")
    print(result if isinstance(result, str) else json.dumps(result, indent=2, ensure_ascii=False))
