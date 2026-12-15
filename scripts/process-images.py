import os
from PIL import Image

root = r"public\images\products"
src = "../extras/medicalsupply-Catalog/source-images"
slugs = []
for name in os.listdir(src):
    stem, _ = os.path.splitext(name)
    slugs.append(stem)
slugs.sort()

thumbs = []
for slug in slugs:
    path = None
    for ext in (".webp", ".png", ".jpg", ".jpeg"):
        candidate = os.path.join(src, slug + ext)
        if os.path.exists(candidate):
            path = candidate
            break
    if not path:
        print("MISSING", slug)
        continue
    im = Image.open(path).convert("RGB")
    w, h = im.size
    target = 4 / 3
    if w / h > target:
        new_w = int(h * target)
        left = (w - new_w) // 2
        im = im.crop((left, 0, left + new_w, h))
    else:
        new_h = int(w / target)
        top = (h - new_h) // 2
        im = im.crop((0, top, w, top + new_h))
    big = im.resize((960, 720), Image.LANCZOS)
    big.save(os.path.join(root, slug + "-960.webp"), "WEBP", quality=82, method=6)
    small = im.resize((480, 360), Image.LANCZOS)
    small.save(os.path.join(root, slug + "-480.webp"), "WEBP", quality=80, method=6)
    thumbs.append((slug, big.resize((220, 165), Image.LANCZOS)))

cols = 6
rows = (len(thumbs) + cols - 1) // cols
sheet = Image.new("RGB", (cols * 220, rows * 165), "#faf8f2")
for i, (slug, t) in enumerate(thumbs):
    sheet.paste(t, ((i % cols) * 220, (i // cols) * 165))
sheet.save(os.path.join(src, "_contact-sheet.jpg"), "JPEG", quality=88)
print("processed", len(thumbs), "products")
