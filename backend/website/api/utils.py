
import requests
from django.conf import settings

def paystack_initialize_payment(email, amount, reference, callback_url):
    url = "https://api.paystack.co/transaction/initialize"
    headers = {
        "Authorization": f"Bearer {settings.PAYSTACK_SECRET_KEY}",
        "Content-Type": "application/json",
    }
    data = {
        "email": email,
        "amount": int(amount),  
        "reference": reference,
        "callback_url": callback_url,
    }
    response = requests.post(url, headers=headers, json=data)
    return response.json()


def paystack_verify_transaction(reference):
    url = f"https://api.paystack.co/transaction/verify/{reference}"
    headers = {
        "Authorization": f"Bearer {settings.PAYSTACK_SECRET_KEY}",
    }
    response = requests.get(url, headers=headers)
    data = response.json().get("data", {})
    status_value = data.get("status")  
    tx_id = data.get("id")
    verified_amount = data.get("amount")  
    return status_value, tx_id, verified_amount


def paystack_create_refund(reference, amount=None, reason=None):
    url = "https://api.paystack.co/refund"
    headers = {
        "Authorization": f"Bearer {settings.PAYSTACK_SECRET_KEY}",
        "Content-Type": "application/json",
    }
    data = {
        "transaction": reference,  # Paystack uses transaction reference
    }
    if amount:
        data["amount"] = int(amount * 100)  # Partial refund in kobo
    if reason:
        data["reason"] = reason  # Custom reason
    response = requests.post(url, headers=headers, json=data)
    return response.json()