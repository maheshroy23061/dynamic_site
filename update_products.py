import json
import re

files = [
    'Aesthetic Sky Blue lenin Shirt & White Lenin Pants Perfect For Beach Vibe.jpg',
    'Beige Leather Sneakers_ vintage-inspired everyday essential.jpg',
    'Bold_ Iconic. Refreshing.💙',
    'Consigue vapers únicos sabrosos aquí.jpg',
    'Dot & Key sunscreen.jpg',
    'Dot & Key.jpg',
    'Dwarves Army Trainer Leather Low-top Sneakers for Women Color Blocking Heel Inlaid Sponge in Beige.jpg',
    'Fanta Post design.jpg',
    'Fotografia Refrigerante.jpg',
    'Glow with the goodness of soft skin.jpg',
    'Nescafe Intense Coffee Drink.jpg',
    'Product poster design.jpg',
    'Prompt Design Creates Packaging for Kasemrad Vitamin Mineral Water - World Brand Design Society.jpg',
    'Stylish Polo Shirts for Men 👕 _ Casual & Smart Outfit Ideas 2026.jpg',
    'Uniforme Quirugico Violetta Antifluidos - FLAMINGO _ M.jpg',
    'Women’s Scrubs and Medical Apparel _ FIGS.jpg',
    'download (1).jpg',
    'download.jpg',
    'fanta product social media poster design _ Graphic_2.jpg',
    'modern headfones.jpg',
    'old money shirt ⚜️.jpg',
    'purple.jpg',
    'red_1.jpg',
    'Кроксы Инфографика.jpg'
]

products = []
for i, f in enumerate(files):
    name = f.split('.')[0].replace('_', ' ')
    if len(name) > 30:
        name = name[:27] + '...'
    
    category = 'clothing'
    if 'Sneaker' in f or 'Кроксы' in f:
        category = 'shoes'
    elif 'headfone' in f or 'sunscreen' in f or 'Vaper' in f or 'Drink' in f or 'vapers' in f:
        category = 'accessories'
        
    products.append({
        'id': i + 1,
        'name': name.title(),
        'category': category,
        'price': 40 + (i * 5),
        'originalPrice': None if i % 3 != 0 else 50 + (i * 6),
        'badge': 'sale' if i % 3 == 0 else ('new' if i % 5 == 0 else None),
        'image': 'assets/' + f,
        'rating': 4.5 + (i % 5) * 0.1,
        'reviews': 50 + i * 15,
        'desc': f'Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. {name.title()} is curated to provide the perfect balance of aesthetic appeal and everyday functionality.',
        'sizes': ['S', 'M', 'L'] if category == 'clothing' else (['UK7', 'UK8', 'UK9'] if category == 'shoes' else ['One Size']),
        'features': ['Premium Quality', 'Durable Material', 'Exceptional Design']
    })

products_str = 'const PRODUCTS = ' + json.dumps(products, indent=2) + ';'

with open('d:/WEBSITE UNIQ/app.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Make sure to use a function for the replacement so that escape chars inside JSON string are not processed by re.sub
content = re.sub(r'const PRODUCTS = \[.*?\];', lambda m: products_str, content, flags=re.DOTALL)

with open('d:/WEBSITE UNIQ/app.js', 'w', encoding='utf-8') as f:
    f.write(content)
