import sys
from pathlib import Path
from google.protobuf import field_mask_pb2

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


def handle_error(ex, label):
    print(f"ERRO em {label}:")
    for error in ex.failure.errors:
        print(f"  {error.error_code} - {error.message}")
    sys.exit(1)


def set_campaign_conversion_goal():
    service = client.get_service("CampaignConversionGoalService")
    op = client.get_type("CampaignConversionGoalOperation")
    goal = op.update
    goal.campaign = CAMPAIGN_RN
    goal.category = client.enums.ConversionActionCategoryEnum.SUBMIT_LEAD_FORM
    goal.origin = client.enums.ConversionOriginEnum.WEBSITE
    goal.biddable = True
    op.update_mask = field_mask_pb2.FieldMask(paths=["biddable"])
    try:
        response = service.mutate_campaign_conversion_goals(customer_id=customer_id, operations=[op])
        print(f"OK: conversion goal -> {response.results[0].resource_name}")
    except GoogleAdsException as ex:
        print("AVISO (nao bloqueante) ao ajustar conversion goal:")
        for error in ex.failure.errors:
            print(f"  {error.error_code} - {error.message}")


def create_asset_group():
    service = client.get_service("AssetGroupService")
    op = client.get_type("AssetGroupOperation")
    ag = op.create
    ag.name = "Sistema - Varejo - Cotacao de Frete"
    ag.campaign = CAMPAIGN_RN
    ag.final_urls.append(FINAL_URL)
    ag.status = client.enums.AssetGroupStatusEnum.PAUSED
    try:
        response = service.mutate_asset_groups(customer_id=customer_id, operations=[op])
        rn = response.results[0].resource_name
        print(f"OK: asset group -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, "criar asset group")


def create_text_asset(text):
    service = client.get_service("AssetService")
    op = client.get_type("AssetOperation")
    asset = op.create
    asset.text_asset.text = text
    try:
        response = service.mutate_assets(customer_id=customer_id, operations=[op])
        return response.results[0].resource_name
    except GoogleAdsException as ex:
        handle_error(ex, f"criar text asset '{text}'")


def link_asset(asset_group_rn, asset_rn, field_type):
    service = client.get_service("AssetGroupAssetService")
    op = client.get_type("AssetGroupAssetOperation")
    aga = op.create
    aga.asset_group = asset_group_rn
    aga.asset = asset_rn
    aga.field_type = field_type
    try:
        response = service.mutate_asset_group_assets(customer_id=customer_id, operations=[op])
        return response.results[0].resource_name
    except GoogleAdsException as ex:
        handle_error(ex, f"vincular asset {asset_rn} como {field_type}")


if __name__ == "__main__":
    set_campaign_conversion_goal()
    asset_group_rn = create_asset_group()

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

    FieldType = client.enums.AssetFieldTypeEnum

    for h in headlines:
        rn = create_text_asset(h)
        link_asset(asset_group_rn, rn, FieldType.HEADLINE)
    for lh in long_headlines:
        rn = create_text_asset(lh)
        link_asset(asset_group_rn, rn, FieldType.LONG_HEADLINE)
    for d in descriptions:
        rn = create_text_asset(d)
        link_asset(asset_group_rn, rn, FieldType.DESCRIPTION)

    link_asset(asset_group_rn, MARKETING_IMAGE_RN, FieldType.MARKETING_IMAGE)
    link_asset(asset_group_rn, SQUARE_IMAGE_RN, FieldType.SQUARE_MARKETING_IMAGE)
    link_asset(asset_group_rn, LOGO_RN, FieldType.LOGO)

    print()
    print("Asset group montado com sucesso.")

    with open(Path(__file__).resolve().parent / "resultado.txt", "a") as f:
        f.write(f"pmax_asset_group_resource_name={asset_group_rn}\n")
    print("Salvo em resultado.txt")
