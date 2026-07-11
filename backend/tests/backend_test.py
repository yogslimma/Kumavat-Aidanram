"""Regression tests for Kumavat Aidanram Interiors API (iteration 3)."""
import os
import re
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://workrates.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


# ---------- Company ----------
def test_company_endpoint():
    r = requests.get(f"{API}/company", timeout=30)
    assert r.status_code == 200
    d = r.json()
    assert d["founder"] == "Aaidanram Kumawat"
    assert d["founded_year"] == 1995
    assert isinstance(d["story"], list) and len(d["story"]) == 4
    s = d["stats"]
    assert s["projects_delivered"] == "25,000+"
    assert s["years_in_craft"] == 31
    assert s["companies_served"] == "50+"
    assert s["team_size"] == "25+"
    for k in ("address", "phone", "whatsapp", "email"):
        assert d.get(k), f"missing {k}"


# ---------- Rates ----------
def test_rates_21_items_range_prices():
    r = requests.get(f"{API}/rates", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert len(data) == 21
    from collections import Counter
    counts = Counter(x["category"] for x in data)
    assert counts == {"Interior": 5, "Painting": 4, "Electrical": 4, "Flooring": 5, "Civil": 3}, counts
    # rate is a range like "₹ 2,500 – 3,500"
    range_pat = re.compile(r"₹\s*[\d,]+\s*[–-]\s*[\d,]+")
    ranges = sum(1 for x in data if range_pat.search(x["rate"]))
    # Almost all should be ranges (allow a few add-on '+ ₹ x' style items)
    assert ranges >= 18, f"Only {ranges}/21 rates are ranges"
    for x in data:
        assert "₹" in x["rate"], f"Rate missing ₹: {x['rate']}"


# ---------- Rate r-13 Home Automation Add-on ----------
def test_rate_r13_home_automation_add_on():
    r = requests.get(f"{API}/rates", timeout=30)
    assert r.status_code == 200
    data = r.json()
    r13 = next((x for x in data if x["id"] == "r-13"), None)
    assert r13 is not None, "r-13 missing"
    assert r13["rate"] == "₹ 2,500+", f"r-13 rate={r13['rate']}"
    assert r13["unit"] == "add-on / sq.ft", f"r-13 unit={r13['unit']}"
    assert not r13["rate"].startswith("+ ₹"), "old format leaked"


# ---------- Clients ----------
def test_clients_at_least_50():
    r = requests.get(f"{API}/clients", timeout=30)
    assert r.status_code == 200
    d = r.json()
    clients = d["clients"]
    assert isinstance(clients, list)
    assert len(clients) >= 50, f"Expected >=50 clients, got {len(clients)}"
    joined = " | ".join(clients)
    for e in ["Tagros", "Jacobs", "BNP Paribas", "APOTEX", "Godrej", "HDFC"]:
        assert e in joined, f"Missing brand {e}"


# ---------- Projects ----------
def test_projects_12_local_company_images():
    r = requests.get(f"{API}/projects", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert len(data) == 12
    for p in data:
        img = p.get("cover_image", "")
        assert img.startswith("/company/"), f"Non-local image: {img}"
        assert "unsplash" not in img and "pexels" not in img


# ---------- Testimonials ----------
def test_testimonials_6_items():
    r = requests.get(f"{API}/testimonials", timeout=30)
    assert r.status_code == 200
    d = r.json()
    assert len(d) == 6


# ---------- Inquiries ----------
def test_create_inquiry():
    payload = {
        "name": "TEST_Iter3 User",
        "email": "test_iter3@example.com",
        "phone": "+91 98702 08351",
        "project_type": "Corporate",
        "budget": "10-20L",
        "message": "TEST inquiry iteration 3"
    }
    r = requests.post(f"{API}/inquiries", json=payload, timeout=30)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["email"] == payload["email"]
    assert "id" in body
