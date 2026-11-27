import os
import re
import json
import xml.etree.ElementTree as ET

BASE_DIR = r"c:\Users\m\Documents\zestmod"
APP_DIR = os.path.join(BASE_DIR, "app")

with open(os.path.join(BASE_DIR, "products_list.json"), "r", encoding="utf-8") as f:
    products = json.load(f)

errors = []

# 1. Main landing keyword checks
checks = [
    ("index.html", "zestmod", 15),
    ("zestmod-com.html", "zestmod com", 15),
    ("zestmod-dot-com.html", "zestmod.com", 15),
    ("zestmods.html", "zestmods", 15),
    ("zestmod-c.html", "zestmod.c", 15)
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

# 2. Product pages check (all 345 pages)
product_pass = 0
for p in products:
    path = os.path.join(APP_DIR, f"{p['slug']}.html")
    if not os.path.exists(path):
        errors.append(f"Missing product file: {path}")
        continue
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()
    clean_text = re.sub(r'<[^>]+>', ' ', content)
    words = clean_text.split()
    title = p['title']
    cnt = len(re.findall(re.escape(title), clean_text, re.IGNORECASE))
    density = (cnt / len(words)) * 100
    if 1.8 <= density <= 2.2:
        product_pass += 1
    else:
        errors.append(f"Product {p['slug']}: density {density:.2f}% (expected ~2.0%), count={cnt}, words={len(words)}")

print(f"PASSED: {product_pass}/{len(products)} product pages have strictly calibrated 2.0% keyword density!")

# 3. New category pages existence check
cat_pages = ["games.html", "apps.html", "emulators.html", "tweaks.html", "trending-mods.html"]
for cp in cat_pages:
    cpp = os.path.join(BASE_DIR, cp)
    if os.path.exists(cpp):
        print(f"PASSED: {cp} exists ({os.path.getsize(cpp)} bytes)")
    else:
        errors.append(f"Missing category page: {cp}")

# 4. Sitemap XML validity
sitemap_path = os.path.join(BASE_DIR, "sitemap.xml")
try:
    tree = ET.parse(sitemap_path)
    root = tree.getroot()
    urls = root.findall("{http://www.sitemaps.org/schemas/sitemap/0.9}url")
    print(f"PASSED: sitemap.xml is valid XML with {len(urls)} URLs")
except Exception as e:
    errors.append(f"sitemap.xml invalid: {e}")

# 5. Critical files
critical_files = [
    "robots.txt",
    "llms.txt",
    "privacy.html",
    "terms.html",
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
