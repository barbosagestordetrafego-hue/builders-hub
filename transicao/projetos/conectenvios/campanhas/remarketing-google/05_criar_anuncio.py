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
AD_GROUP_RESOURCE_NAME = "customers/8633709621/adGroups/196751555457"

ASSETS_DIR = Path(__file__).resolve().parent / "assets"


def handle_error(ex, label):
    print(f"ERRO em {label}:")
    for error in ex.failure.errors:
        print(f"  {error.error_code} - {error.message}")
    sys.exit(1)


def upload_image_asset(file_path, name):
    asset_service = client.get_service("AssetService")
    op = client.get_type("AssetOperation")
    asset = op.create
    asset.name = name
    asset.type_ = client.enums.AssetTypeEnum.IMAGE
    with open(file_path, "rb") as f:
        asset.image_asset.data = f.read()

    try:
        response = asset_service.mutate_assets(customer_id=customer_id, operations=[op])
        rn = response.results[0].resource_name
        print(f"OK: asset '{name}' -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, f"upload asset {name}")


def create_responsive_display_ad(marketing_image_rn, square_image_rn):
    ad_group_ad_service = client.get_service("AdGroupAdService")
    op = client.get_type("AdGroupAdOperation")
    ad_group_ad = op.create
    ad_group_ad.ad_group = AD_GROUP_RESOURCE_NAME
    ad_group_ad.status = client.enums.AdGroupAdStatusEnum.PAUSED

    ad = ad_group_ad.ad
    ad.final_urls.append("https://app.conectenvios.com.br")

    rda = ad.responsive_display_ad

    headlines = [
        "Volte a enviar mais barato",
        "Sentimos sua falta",
        "Cote frete em segundos",
        "Reative sua conta gratis",
        "Frete ate 80% off",
    ]
    for h in headlines:
        text_asset = client.get_type("AdTextAsset")
        text_asset.text = h
        rda.headlines.append(text_asset)

    long_headline = client.get_type("AdTextAsset")
    long_headline.text = "Conectenvios: volte a cotar frete com ate 80% de desconto"
    rda.long_headline = long_headline

    descriptions = [
        "Sua conta na Conectenvios ja existe. Volte e cote frete em segundos.",
        "Compare Correios, Jadlog, J&T e mais em um so lugar, sem sair de casa.",
        "Pagamento e acompanhamento 100% online, sem burocracia.",
        "Reative agora e aproveite condicoes especiais de frete.",
    ]
    for d in descriptions:
        text_asset = client.get_type("AdTextAsset")
        text_asset.text = d
        rda.descriptions.append(text_asset)

    rda.business_name = "Conectenvios"

    marketing_image = client.get_type("AdImageAsset")
    marketing_image.asset = marketing_image_rn
    rda.marketing_images.append(marketing_image)

    square_image = client.get_type("AdImageAsset")
    square_image.asset = square_image_rn
    rda.square_marketing_images.append(square_image)

    try:
        response = ad_group_ad_service.mutate_ad_group_ads(
            customer_id=customer_id, operations=[op]
        )
        rn = response.results[0].resource_name
        print(f"OK: anuncio criado (PAUSED) -> {rn}")
        return rn
    except GoogleAdsException as ex:
        handle_error(ex, "criar anuncio")


if __name__ == "__main__":
    marketing_rn = upload_image_asset(
        ASSETS_DIR / "paisagem-1200x628.png", "Conectenvios - Remarketing - Paisagem"
    )
    square_rn = upload_image_asset(
        ASSETS_DIR / "quadrada-1080x1080.png", "Conectenvios - Remarketing - Quadrada"
    )
    ad_rn = create_responsive_display_ad(marketing_rn, square_rn)

    with open(Path(__file__).resolve().parent / "resultado.txt", "a") as f:
        f.write(f"marketing_image_resource_name={marketing_rn}\n")
        f.write(f"square_image_resource_name={square_rn}\n")
        f.write(f"ad_resource_name={ad_rn}\n")
    print("Salvo em resultado.txt")
