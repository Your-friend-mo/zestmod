import os
import re
import json
import xml.etree.ElementTree as ET

BASE_DIR = r"c:\Users\m\Documents\zestmod"
APP_DIR = os.path.join(BASE_DIR, "app")

with open(os.path.join(BASE_DIR, "products_list.json"), "r", encoding="utf-8") as f:
    products = json.load(f)

errors = []

# 1. Main keyword checks
checks = [
    ("index.html", "zestmod", 30),
    ("zestmod-com.html", "zestmod com", 30),
    ("zestmod-dot-com.html", "zestmod.com", 30),
    ("zestmods.html", "zestmods", 30),
    ("zestmod-c.html", "zestmod.c", 30)
]

for filename, kw, expected in checks:
    path = os.path.join(BASE_DIR, filename)
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    cnt = len(re.findall(re.escape(kw), content, re.IGNORECASE))
    if cnt != expected:
        errors.append(f"{filename}: expected {expected} '{kw}', got {cnt}")
    else:
        print(f"PASSED: {filename} has exactly {cnt} occurrences of '{kw}'")

# 2. Product pages check
product_pass = 0
for p in products:
    path = os.path.join(APP_DIR, f"{p['slug']}.html")
    if not os.path.exists(path):
        errors.append(f"Missing product file: {path}")
        continue
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    title = p['title']
    cnt = len(re.findall(re.escape(title), content, re.IGNORECASE))
    if cnt != 30:
        errors.append(f"Product {p['slug']}: expected 30 '{title}', got {cnt}")
    else:
        product_pass += 1

print(f"PASSED: {product_pass}/{len(products)} product pages have exactly 30 occurrences of their title keyword!")

# 3. Sitemap XML validity
sitemap_path = os.path.join(BASE_DIR, "sitemap.xml")
try:
    tree = ET.parse(sitemap_path)
    root = tree.getroot()
    urls = root.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url")
    print(f"PASSED: sitemap.xml is valid XML with {len(urls)} URLs")
except Exception as e:
    errors.append(f"sitemap.xml invalid: {e}")

# 4. Critical files existence
critical_files = [
    "robots.txt",
    "llms.txt",
    "privacy.html",
    "terms.html",
    "about.html",
    "contact.html",
    "css/locker.css",
    "js/locker.js",
    "js/offers.json",
    "downloads/app.apk"
]
for cf in critical_files:
    cfp = os.path.join(BASE_DIR, cf.replace('/', '\\'))
    if os.path.exists(cfp):
        print(f"PASSED: {cf} exists ({os.path.getsize(cfp)} bytes)")
    else:
        errors.append(f"Missing file: {cf}")

if errors:
    print(f"\nFAILURES ({len(errors)}):")
    for err in errors[:20]:
        print(" - " + err)
else:
    print("\nALL 100% OF VERIFICATION CHECKS PASSED PERFECTLY!")
