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
ASSETS_DIR = Path(__file__).resolve().parent / "assets"
BUDGET_RN = "customers/8633709621/campaignBudgets/15777188806"  # ja criado


def handle_error(ex, label):
    print(f"ERRO em {label}:")
    for error in ex.failure.errors:
        print(f"  {error.error_code} - {error.message}")
    sys.exit(1)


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


def upload_image_asset(file_path, name):
    service = client.get_service("AssetService")
    op = client.get_type("AssetOperation")
    asset = op.create
    asset.name = name
    asset.type_ = client.enums.AssetTypeEnum.IMAGE
    with open(file_path, "rb") as f:
        asset.image_asset.data = f.read()
    try:
        response = service.mutate_assets(customer_id=customer_id, operations=[op])
        rn = response.results[0].resource_name
        print(f"OK: asset '{name}' -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, f"upload asset {name}")


if __name__ == "__main__":
    business_name_rn = create_text_asset("Conectenvios")
    print(f"OK: business name asset -> {business_name_rn}")
    logo_rn = upload_image_asset(ASSETS_DIR / "logo-quadrado-512.png", "Conectenvios - Logo Quadrado")

    googleads_service = client.get_service("GoogleAdsService")
    campaign_service = client.get_service("CampaignService")

    campaign_temp_rn = campaign_service.campaign_path(customer_id, "-1")

    campaign_op = client.get_type("MutateOperation")
    campaign = campaign_op.campaign_operation.create
    campaign.resource_name = campaign_temp_rn
    campaign.name = "[PMax][Sistema] Varejo - Cotacao de Frete (05/08/2026)"
    campaign.advertising_channel_type = client.enums.AdvertisingChannelTypeEnum.PERFORMANCE_MAX
    campaign.status = client.enums.CampaignStatusEnum.PAUSED
    campaign.campaign_budget = BUDGET_RN
    campaign.bidding_strategy_type = client.enums.BiddingStrategyTypeEnum.MAXIMIZE_CONVERSIONS
    campaign.maximize_conversions = client.get_type("MaximizeConversions")
    campaign.contains_eu_political_advertising = (
        client.enums.EuPoliticalAdvertisingStatusEnum.DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING
    )

    business_name_op = client.get_type("MutateOperation")
    ca1 = business_name_op.campaign_asset_operation.create
    ca1.campaign = campaign_temp_rn
    ca1.asset = business_name_rn
    ca1.field_type = client.enums.AssetFieldTypeEnum.BUSINESS_NAME

    logo_op = client.get_type("MutateOperation")
    ca2 = logo_op.campaign_asset_operation.create
    ca2.campaign = campaign_temp_rn
    ca2.asset = logo_rn
    ca2.field_type = client.enums.AssetFieldTypeEnum.LOGO

    try:
        response = googleads_service.mutate(
            customer_id=customer_id,
            mutate_operations=[campaign_op, business_name_op, logo_op],
        )
        campaign_rn = response.mutate_operation_responses[0].campaign_result.resource_name
        print(f"OK: campanha PMax (PAUSED) -> {campaign_rn}")
        with open(Path(__file__).resolve().parent / "resultado.txt", "a") as f:
            f.write(f"pmax_business_name_asset={business_name_rn}\n")
            f.write(f"pmax_logo_asset={logo_rn}\n")
            f.write(f"pmax_campaign_resource_name={campaign_rn}\n")
    except GoogleAdsException as ex:
        handle_error(ex, "criar campanha + brand guidelines")
