"""Regression tests for Kumavat Aidanram Interiors API (iteration 2)."""
import os
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://workrates.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


# ---------- Rates ----------
def test_rates_16_items_across_5_categories():
    r = requests.get(f"{API}/rates", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    assert len(data) == 16, f"Expected 16 rates, got {len(data)}"
    cats = {x["category"] for x in data}
    assert cats == {"Interior", "Painting", "Electrical", "Flooring", "Civil"}, cats
    counts = {c: sum(1 for x in data if x["category"] == c) for c in cats}
    assert counts["Painting"] == 3
    assert counts["Electrical"] == 3
    assert counts["Flooring"] == 4
    assert counts["Interior"] == 4
    assert counts["Civil"] == 2


# ---------- Clients ----------
def test_clients_returns_11_names():
    r = requests.get(f"{API}/clients", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert "clients" in data
    clients = data["clients"]
    assert len(clients) == 11
    expected_substr = ["Tagros", "Jacobs", "BNP Paribas", "APOTEX", "Nike Mumbai",
                       "GEP Worldwide", "SCOR", "Pfizer", "UTI", "Dee Arch", "Camps India"]
    joined = " | ".join(clients)
    for e in expected_substr:
        assert e in joined, f"Missing client {e} in {joined}"


# ---------- Projects ----------
def test_projects_8_with_client_field():
    r = requests.get(f"{API}/projects", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert len(data) == 8
    for p in data:
        assert p.get("client"), f"Project missing client: {p['id']}"
    tagros = [p for p in data if p["id"] == "p-01"][0]
    assert tagros["client"] == "Tagros Chemicals India Pvt Ltd"


def test_projects_filter_by_category():
    r = requests.get(f"{API}/projects", params={"category": "Retail"}, timeout=30)
    assert r.status_code == 200
    assert all(p["category"] == "Retail" for p in r.json())


# ---------- Testimonials ----------
def test_testimonials_5_items():
    r = requests.get(f"{API}/testimonials", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert len(data) == 5
    ids = {t["id"] for t in data}
    assert ids == {"t-01", "t-02", "t-03", "t-04", "t-05"}
    roles_joined = " | ".join(t["role"] for t in data)
    for expected in ["Tagros", "BNP Paribas", "Nike", "Apotex", "Powai"]:
        assert expected in roles_joined, f"Missing {expected}"


# ---------- Inquiries ----------
def test_create_inquiry_and_persist():
    payload = {
        "name": "TEST_Regression User",
        "email": "test_regression@example.com",
        "phone": "+91 98702 08351",
        "project_type": "Corporate",
        "budget": "10-20L",
        "message": "TEST inquiry from iteration 2"
    }
    r = requests.post(f"{API}/inquiries", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["name"] == payload["name"]
    assert body["email"] == payload["email"]
    assert "id" in body

    # verify persisted via GET list
    g = requests.get(f"{API}/inquiries", timeout=30)
    assert g.status_code == 200
    ids = [i["id"] for i in g.json()]
    assert body["id"] in ids


def test_inquiry_requires_email():
    r = requests.post(f"{API}/inquiries", json={"name": "x", "message": "y"}, timeout=30)
    assert r.status_code == 422
