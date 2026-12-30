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

USER_LIST_RESOURCE_NAME = "customers/8633709621/userLists/9442891499"
DAILY_BUDGET_MICROS = 10_000_000  # R$10/dia


def handle_error(ex, label):
    print(f"ERRO em {label}:")
    for error in ex.failure.errors:
        print(f"  {error.error_code} - {error.message}")
    sys.exit(1)


def create_budget():
    budget_service = client.get_service("CampaignBudgetService")
    op = client.get_type("CampaignBudgetOperation")
    budget = op.create
    budget.name = "Conectenvios - Sistema - Remarketing Display - Orcamento"
    budget.amount_micros = DAILY_BUDGET_MICROS
    budget.delivery_method = client.enums.BudgetDeliveryMethodEnum.STANDARD
    budget.explicitly_shared = False
    try:
        response = budget_service.mutate_campaign_budgets(
            customer_id=customer_id, operations=[op]
        )
        rn = response.results[0].resource_name
        print(f"OK: budget criado -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, "criar budget")


def create_campaign(budget_resource_name):
    campaign_service = client.get_service("CampaignService")
    op = client.get_type("CampaignOperation")
    campaign = op.create
    campaign.name = "[Display][Sistema] Remarketing - Inativos (05/08/2026)"
    campaign.advertising_channel_type = client.enums.AdvertisingChannelTypeEnum.DISPLAY
    campaign.status = client.enums.CampaignStatusEnum.PAUSED
    campaign.campaign_budget = budget_resource_name
    campaign.target_spend = client.get_type("TargetSpend")
    campaign.contains_eu_political_advertising = (
        client.enums.EuPoliticalAdvertisingStatusEnum.DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING
    )

    try:
        response = campaign_service.mutate_campaigns(
            customer_id=customer_id, operations=[op]
        )
        rn = response.results[0].resource_name
        print(f"OK: campanha criada (PAUSED) -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, "criar campanha")


def create_ad_group(campaign_resource_name):
    ad_group_service = client.get_service("AdGroupService")
    op = client.get_type("AdGroupOperation")
    ad_group = op.create
    ad_group.name = "Remarketing - Inativos Sistema"
    ad_group.campaign = campaign_resource_name
    ad_group.status = client.enums.AdGroupStatusEnum.PAUSED
    ad_group.type_ = client.enums.AdGroupTypeEnum.DISPLAY_STANDARD

    try:
        response = ad_group_service.mutate_ad_groups(
            customer_id=customer_id, operations=[op]
        )
        rn = response.results[0].resource_name
        print(f"OK: ad group criado (PAUSED) -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, "criar ad group")


def attach_audience(ad_group_resource_name):
    criterion_service = client.get_service("AdGroupCriterionService")
    op = client.get_type("AdGroupCriterionOperation")
    criterion = op.create
    criterion.ad_group = ad_group_resource_name
    criterion.user_list.user_list = USER_LIST_RESOURCE_NAME
    criterion.status = client.enums.AdGroupCriterionStatusEnum.ENABLED

    try:
        response = criterion_service.mutate_ad_group_criteria(
            customer_id=customer_id, operations=[op]
        )
        rn = response.results[0].resource_name
        print(f"OK: audiencia (Customer Match) anexada ao ad group -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, "anexar audiencia")


if __name__ == "__main__":
    budget_rn = "customers/8633709621/campaignBudgets/15772047102"  # ja criado
    campaign_rn = create_campaign(budget_rn)
    ad_group_rn = create_ad_group(campaign_rn)
    criterion_rn = attach_audience(ad_group_rn)

    with open(Path(__file__).resolve().parent / "resultado.txt", "a") as f:
        f.write(f"budget_resource_name={budget_rn}\n")
        f.write(f"campaign_resource_name={campaign_rn}\n")
        f.write(f"ad_group_resource_name={ad_group_rn}\n")
        f.write(f"criterion_resource_name={criterion_rn}\n")
    print("Salvo em resultado.txt")
    print()
    print("IMPORTANTE: campanha e ad group criados como PAUSED. Falta subir o anuncio (RDA) -- sem anuncio, nada roda mesmo se ativar.")
