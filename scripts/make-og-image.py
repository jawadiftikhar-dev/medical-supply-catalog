from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
bg = Image.new("RGB", (W, H), "#faf8f2")
d = ImageDraw.Draw(bg)

# soft sage field on the right
blob = Image.new("RGB", (W, H), "#faf8f2")
bd = ImageDraw.Draw(blob)
bd.ellipse((640, -160, 1360, 560), fill="#d8e6dc")
bd.ellipse((820, 320, 1320, 820), fill="#f0e1c8")
bg = Image.blend(bg, blob, 0.75)
d = ImageDraw.Draw(bg)


def font(path, size):
    return ImageFont.truetype(path, size)


sans = "C:/Windows/Fonts/segoeui.ttf"
sans_sb = "C:/Windows/Fonts/seguisb.ttf"
mono = "C:/Windows/Fonts/consola.ttf"

# index rail
d.rectangle((0, 0, W, 54), fill="#16211c")
d.text((64, 18), "SUPPLY DESK  ·  MON–SAT  ·  LAHORE, PAKISTAN", font=font(mono, 17), fill="#faf8f2")
d.text((W - 300, 18), "FREE & OPEN SOURCE", font=font(mono, 17), fill="#d8e6dc")

# brand mark
d.rounded_rectangle((64, 104, 116, 156), radius=13, fill="#1c5c46")
d.rectangle((85, 112, 95, 148), fill="#faf8f2")
d.rectangle((73, 124, 107, 136), fill="#faf8f2")
d.ellipse((107, 106, 115, 114), fill="#f0e1c8")

# kicker
d.text((130, 118), "MEDICAL SUPPLY CATALOG", font=font(mono, 20), fill="#1c5c46")

# headline
head = font(sans_sb, 84)
d.text((60, 160), "Clinical supplies,", font=head, fill="#16211c")
d.text((60, 256), "cataloged", font=head, fill="#16211c")
d.text((60, 352), "with care.", font=head, fill="#16211c")

# sub
d.text((64, 470), "30 supplies  ·  8 categories  ·  wishlist, search & quotes",
       font=font(sans, 26), fill="#4a564f")

# url pill
d.rounded_rectangle((64, 520, 620, 574), radius=27, fill="#16211c")
d.text((90, 534), "medical-supply.jawadiftikhar.com", font=font(mono, 21), fill="#faf8f2")

# product image card
prod = Image.open("public/images/products/stethoscope-960.webp").convert("RGB")
prod = prod.resize((330, 248))
card = Image.new("RGB", (370, 330), "#ffffff")
cd = ImageDraw.Draw(card)
cd.rounded_rectangle((0, 0, 369, 329), radius=20, fill="#ffffff")
card.paste(prod, (20, 20))
cd.text((20, 282), "MSC-DIA-04", font=font(mono, 15), fill="#6d776f")
cd.text((250, 282), "Rs 10,900", font=font(mono, 15), fill="#16211c")
mask = Image.new("L", (370, 330), 0)
md = ImageDraw.Draw(mask)
md.rounded_rectangle((0, 0, 369, 329), radius=20, fill=255)
bg.paste(card, (740, 190), mask)

bg.save("public/og-image.png", "PNG")
print("og-image.png", bg.size)
