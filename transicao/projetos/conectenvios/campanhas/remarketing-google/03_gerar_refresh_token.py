from pathlib import Path
from google_auth_oauthlib.flow import InstalledAppFlow

ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
env = {}
with open(ENV_PATH) as f:
    for line in f:
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip()

client_config = {
    "installed": {
        "client_id": env["GOOGLE_ADS_OAUTH_CLIENT_ID"],
        "client_secret": env["GOOGLE_ADS_OAUTH_CLIENT_SECRET"],
        "auth_uri": "https://accounts.google.com/o/oauth2/auth",
        "token_uri": "https://oauth2.googleapis.com/token",
        "redirect_uris": ["http://localhost"],
    }
}

SCOPES = [
    "https://www.googleapis.com/auth/adwords",
    "https://www.googleapis.com/auth/datamanager",
]

flow = InstalledAppFlow.from_client_config(client_config, scopes=SCOPES)
print("=" * 70)
print("Abra este link no navegador (com a conta Google que tem acesso")
print("Standard/Admin na conta de Google Ads da Conectenvios) e aprove:")
print("=" * 70)

credentials = flow.run_local_server(port=0, prompt="consent", open_browser=False)

print()
print("=" * 70)
print("REFRESH TOKEN NOVO (com escopo adwords + datamanager):")
print(credentials.refresh_token)
print("=" * 70)

out_path = Path(__file__).resolve().parent / "novo_refresh_token.txt"
with open(out_path, "w") as f:
    f.write(credentials.refresh_token)
print(f"Salvo tambem em {out_path}")
