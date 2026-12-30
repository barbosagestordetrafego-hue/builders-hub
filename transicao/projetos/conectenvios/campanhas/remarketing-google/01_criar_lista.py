import os
import sys
import csv
import re
import hashlib
from pathlib import Path

# Carrega .env do cliente manualmente (sem depender de python-dotenv)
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

LIST_NAME = "Conectenvios - Sistema - Inativos p/ Remarketing (05/08/2026)"
LIST_DESC = (
    "Contatos Inativo Antigo + Inativo Recente extraidos da plataforma pela Gabi (Conectenvios). "
    "Combinado do Replanejamento de Quarter 08/07/2026 - remarketing para base ja cadastrada."
)


def create_user_list():
    user_list_service = client.get_service("UserListService")
    op = client.get_type("UserListOperation")
    user_list = op.create
    user_list.name = LIST_NAME
    user_list.description = LIST_DESC
    user_list.membership_life_span = 540  # maximo permitido (~18 meses)
    user_list.crm_based_user_list.upload_key_type = (
        client.enums.CustomerMatchUploadKeyTypeEnum.CONTACT_INFO
    )
    user_list.crm_based_user_list.data_source_type = (
        client.enums.UserListCrmDataSourceTypeEnum.FIRST_PARTY
    )

    try:
        response = user_list_service.mutate_user_lists(
            customer_id=customer_id, operations=[op]
        )
        resource_name = response.results[0].resource_name
        print(f"OK: user list criada -> {resource_name}")
        return resource_name
    except GoogleAdsException as ex:
        print("ERRO ao criar user list:")
        for error in ex.failure.errors:
            print(f"  {error.error_code} - {error.message}")
        sys.exit(1)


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


def build_operations(contatos):
    operations = []
    for email, phone in contatos:
        user_data = client.get_type("UserData")

        ui_email = client.get_type("UserIdentifier")
        ui_email.hashed_email = sha256_hex(email)
        user_data.user_identifiers.append(ui_email)

        ui_phone = client.get_type("UserIdentifier")
        ui_phone.hashed_phone_number = sha256_hex(phone)
        user_data.user_identifiers.append(ui_phone)

        op = client.get_type("OfflineUserDataJobOperation")
        op.create = user_data
        operations.append(op)
    return operations


def upload_contacts(user_list_resource_name, contatos):
    job_service = client.get_service("OfflineUserDataJobService")
    job = client.get_type("OfflineUserDataJob")
    job.type_ = client.enums.OfflineUserDataJobTypeEnum.CUSTOMER_MATCH_USER_LIST
    job.customer_match_user_list_metadata.user_list = user_list_resource_name

    try:
        create_response = job_service.create_offline_user_data_job(
            customer_id=customer_id, job=job
        )
    except GoogleAdsException as ex:
        print("ERRO ao criar offline user data job:")
        for error in ex.failure.errors:
            print(f"  {error.error_code} - {error.message}")
        sys.exit(1)

    job_resource_name = create_response.resource_name
    print(f"OK: job criado -> {job_resource_name}")

    operations = build_operations(contatos)

    request = client.get_type("AddOfflineUserDataJobOperationsRequest")
    request.resource_name = job_resource_name
    request.operations = operations
    request.enable_partial_failure = True

    try:
        add_response = job_service.add_offline_user_data_job_operations(request=request)
        if add_response.partial_failure_error and add_response.partial_failure_error.code != 0:
            print("AVISO: partial failure ao adicionar operacoes:")
            print(add_response.partial_failure_error.message)
        else:
            print(f"OK: {len(operations)} contatos adicionados ao job")
    except GoogleAdsException as ex:
        print("ERRO ao adicionar operacoes ao job:")
        for error in ex.failure.errors:
            print(f"  {error.error_code} - {error.message}")
        sys.exit(1)

    try:
        job_service.run_offline_user_data_job(resource_name=job_resource_name)
        print(f"OK: job disparado para processamento (assincrono) -> {job_resource_name}")
    except GoogleAdsException as ex:
        print("ERRO ao rodar o job:")
        for error in ex.failure.errors:
            print(f"  {error.error_code} - {error.message}")
        sys.exit(1)

    return job_resource_name


if __name__ == "__main__":
    contatos = load_contacts()
    print(f"Contatos a enviar: {len(contatos)}")
    user_list_resource_name = create_user_list()
    job_resource_name = upload_contacts(user_list_resource_name, contatos)

    with open(Path(__file__).resolve().parent / "resultado.txt", "w") as f:
        f.write(f"user_list_resource_name={user_list_resource_name}\n")
        f.write(f"job_resource_name={job_resource_name}\n")
    print("Salvo em resultado.txt")
