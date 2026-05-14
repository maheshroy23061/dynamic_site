import re

with open('d:/WEBSITE UNIQ/styles.css', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove any appended .product-real-image
content = re.sub(r'\.product-real-image\s*\{[^\}]+\}', '', content)

enhanced_css = """
/* Enhanced Image Fitting */
.product-real-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
  mix-blend-mode: multiply;
}

[data-theme="dark"] .product-real-image {
  mix-blend-mode: normal;
}

.card-img-inner {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--surface);
  position: relative;
  width: 100%;
  aspect-ratio: 1;
}

.hero-product-img {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--surface);
  position: relative;
  width: 100%;
  aspect-ratio: 1;
}

/* Enhanced Color Impact */
.hero-card-glow-ring {
  background: radial-gradient(circle, var(--accent-glow), transparent 60%);
  opacity: 0.9 !important;
  filter: blur(30px);
}

.global-bg .orb-1 {
  opacity: 0.8;
  filter: blur(90px);
}
.global-bg .orb-2 {
  opacity: 0.6;
  filter: blur(100px);
}
.global-bg .orb-3 {
  opacity: 0.5;
  filter: blur(100px);
}

.card-glow {
  background: linear-gradient(135deg, var(--accent-glass) 0%, var(--accent-glow) 100%);
  opacity: 0.8;
}

.product-card:hover .card-glow {
  opacity: 1;
}

body {
  transition: background 0.8s ease, color 0.8s ease;
}

.hero-title em {
  text-shadow: 0 0 30px var(--accent-glow);
}
"""

content += enhanced_css

with open('d:/WEBSITE UNIQ/styles.css', 'w', encoding='utf-8') as f:
    f.write(content)
