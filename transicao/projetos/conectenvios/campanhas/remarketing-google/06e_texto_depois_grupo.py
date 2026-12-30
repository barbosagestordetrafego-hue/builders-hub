import sys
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

from google.ads.googleads.client import GoogleAdsClient
from google.ads.googleads.errors import GoogleAdsException

client = GoogleAdsClient.load_from_dict(
    {
        "developer_token": env["GOOGLE_ADS_DEVELOPER_TOKEN"],
        "client_id": env["GOOGLE_ADS_OAUTH_CLIENT_ID"],
        "client_secret": env["GOOGLE_ADS_OAUTH_CLIENT_SECRET"],
        "refresh_token": env["GOOGLE_ADS_OAUTH_REFRESH_TOKEN"],
        "login_customer_id": env["GOOGLE_ADS_LOGIN_CUSTOMER_ID"],
        "use_proto_plus": True,
    }
)
customer_id = env["GOOGLE_ADS_CUSTOMER_ID"]

CAMPAIGN_RN = "customers/8633709621/campaigns/24107273165"
FINAL_URL = "https://fretebarato.conectenvios.com.br"
MARKETING_IMAGE_RN = "customers/8633709621/assets/403894572188"
SQUARE_IMAGE_RN = "customers/8633709621/assets/403894811447"
LOGO_RN = "customers/8633709621/assets/404083006203"

headlines = [
    "Frete ate 80% mais barato",
    "Compare transportadoras",
    "Correios, Jadlog e mais",
    "Economize em cada envio",
    "Frete barato pra sua loja",
]
long_headlines = [
    "Conectenvios: cote frete com varias transportadoras e economize ate 80%",
]
descriptions = [
    "Compare Correios, Jadlog, J&T e mais em segundos, sem sair de casa.",
    "Cotacao multipla, pagamento online e acompanhamento em tempo real.",
    "Ideal para quem vende online e precisa enviar com frequencia.",
    "Cadastro rapido e sem burocracia. Comece a economizar hoje.",
]


def create_text_asset(text):
    service = client.get_service("AssetService")
    op = client.get_type("AssetOperation")
    asset = op.create
    asset.text_asset.text = text
    response = service.mutate_assets(customer_id=customer_id, operations=[op])
    return response.results[0].resource_name


print("Criando text assets...")
headline_rns = [create_text_asset(h) for h in headlines]
long_headline_rns = [create_text_asset(h) for h in long_headlines]
description_rns = [create_text_asset(d) for d in descriptions]
print(f"OK: {len(headline_rns)} headlines, {len(long_headline_rns)} long headlines, {len(description_rns)} descriptions")

asset_group_service = client.get_service("AssetGroupService")
googleads_service = client.get_service("GoogleAdsService")
FieldType = client.enums.AssetFieldTypeEnum

asset_group_temp_rn = asset_group_service.asset_group_path(customer_id, "-100")
operations = []

op = client.get_type("MutateOperation")
ag = op.asset_group_operation.create
ag.resource_name = asset_group_temp_rn
ag.name = "Sistema - Varejo - Cotacao de Frete"
ag.campaign = CAMPAIGN_RN
ag.final_urls.append(FINAL_URL)
ag.status = client.enums.AssetGroupStatusEnum.PAUSED
operations.append(op)


def link_existing_asset(asset_rn, field_type):
    op = client.get_type("MutateOperation")
    aga = op.asset_group_asset_operation.create
    aga.asset_group = asset_group_temp_rn
    aga.asset = asset_rn
    aga.field_type = field_type
    operations.append(op)


for rn in headline_rns:
    link_existing_asset(rn, FieldType.HEADLINE)
for rn in long_headline_rns:
    link_existing_asset(rn, FieldType.LONG_HEADLINE)
for rn in description_rns:
    link_existing_asset(rn, FieldType.DESCRIPTION)

link_existing_asset(MARKETING_IMAGE_RN, FieldType.MARKETING_IMAGE)
link_existing_asset(SQUARE_IMAGE_RN, FieldType.SQUARE_MARKETING_IMAGE)
link_existing_asset(LOGO_RN, FieldType.LOGO)

try:
    response = googleads_service.mutate(customer_id=customer_id, mutate_operations=operations)
    asset_group_rn = None
    for r in response.mutate_operation_responses:
        if r._pb.HasField("asset_group_result"):
            asset_group_rn = r.asset_group_result.resource_name
    print(f"OK: asset group criado -> {asset_group_rn}")
    with open(Path(__file__).resolve().parent / "resultado.txt", "a") as f:
        f.write(f"pmax_asset_group_resource_name={asset_group_rn}\n")
except GoogleAdsException as ex:
    print("ERRO:")
    for error in ex.failure.errors:
        print(f"  {error.error_code} - {error.message}")
    sys.exit(1)
