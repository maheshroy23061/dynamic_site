import re

with open('d:/WEBSITE UNIQ/styles.css', 'r', encoding='utf-8') as f:
    content = f.read()

# Clean up previously appended styles if they exist
content = re.sub(r'/\* Enhanced Image Fitting \*/.*', '', content, flags=re.DOTALL)

enhanced_css = """/* Enhanced Image Fitting */
.product-placeholder {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0; left: 0; bottom: 0; right: 0;
  display: block !important;
}

.product-real-image {
  width: 100% !important;
  height: 100% !important;
  object-fit: cover !important;
  border-radius: inherit;
  mix-blend-mode: multiply;
  display: block;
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
  aspect-ratio: 1 !important;
}

.hero-product-img {
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--surface);
  position: relative;
  width: 100%;
  aspect-ratio: 1 !important;
  min-height: 400px;
}

/* Enhanced Color Impact */
.hero-card-glow-ring {
  background: radial-gradient(circle, var(--accent-glow), transparent 60%);
  opacity: 0.9 !important;
  filter: blur(30px);
}

.global-bg .orb-1 {
  opacity: 0.8 !important;
  filter: blur(90px) !important;
}
.global-bg .orb-2 {
  opacity: 0.6 !important;
  filter: blur(100px) !important;
}
.global-bg .orb-3 {
  opacity: 0.5 !important;
  filter: blur(100px) !important;
}

.card-glow {
  background: linear-gradient(135deg, var(--accent-glass) 0%, var(--accent-glow) 100%) !important;
  opacity: 0.8 !important;
}

.product-card:hover .card-glow {
  opacity: 1 !important;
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
