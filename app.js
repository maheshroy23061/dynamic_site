/**
 * AURA — Premium E-Commerce Application
 * =========================================
 * Architecture: Modular vanilla JS, SPA-style routing
 * Features:
 *   - Dynamic color-based theme system (HSL CSS variables)
 *   - Client-side routing (Home / Shop / Product Detail)
 *   - Cart with localStorage persistence
 *   - IntersectionObserver scroll reveals
 *   - 3D tilt effects on product cards
 *   - Custom cursor tracking
 *   - Animated number counters
 */

'use strict';

/* ============================================================
   1. DATA — Products + Color Palette
   ============================================================ */


const PRODUCTS = [
  {
    "id": 1,
    "name": "Aesthetic Sky Blue Lenin Sh...",
    "category": "clothing",
    "price": 40,
    "originalPrice": 50,
    "badge": "sale",
    "image": "assets/Aesthetic Sky Blue lenin Shirt & White Lenin Pants Perfect For Beach Vibe.jpg",
    "rating": 4.5,
    "reviews": 50,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Aesthetic Sky Blue Lenin Sh... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 2,
    "name": "Beige Leather Sneakers  Vin...",
    "category": "shoes",
    "price": 45,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Beige Leather Sneakers_ vintage-inspired everyday essential.jpg",
    "rating": 4.6,
    "reviews": 65,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Beige Leather Sneakers  Vin... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "UK7",
      "UK8",
      "UK9"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 3,
    "name": "Bold  Iconic",
    "category": "clothing",
    "price": 50,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Bold_ Iconic. Refreshing.\ud83d\udc99",
    "rating": 4.7,
    "reviews": 80,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Bold  Iconic is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 4,
    "name": "Consigue Vapers \u00danicos Sabr...",
    "category": "accessories",
    "price": 55,
    "originalPrice": 68,
    "badge": "sale",
    "image": "assets/Consigue vapers \u00fanicos sabrosos aqu\u00ed.jpg",
    "rating": 4.8,
    "reviews": 95,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Consigue Vapers \u00danicos Sabr... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "One Size"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 5,
    "name": "Dot & Key Sunscreen",
    "category": "accessories",
    "price": 60,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Dot & Key sunscreen.jpg",
    "rating": 4.9,
    "reviews": 110,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Dot & Key Sunscreen is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "One Size"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 6,
    "name": "Dot & Key",
    "category": "clothing",
    "price": 65,
    "originalPrice": null,
    "badge": "new",
    "image": "assets/Dot & Key.jpg",
    "rating": 4.5,
    "reviews": 125,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Dot & Key is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 7,
    "name": "Dwarves Army Trainer Leathe...",
    "category": "shoes",
    "price": 70,
    "originalPrice": 86,
    "badge": "sale",
    "image": "assets/Dwarves Army Trainer Leather Low-top Sneakers for Women Color Blocking Heel Inlaid Sponge in Beige.jpg",
    "rating": 4.6,
    "reviews": 140,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Dwarves Army Trainer Leathe... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "UK7",
      "UK8",
      "UK9"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 8,
    "name": "Fanta Post Design",
    "category": "clothing",
    "price": 75,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Fanta Post design.jpg",
    "rating": 4.7,
    "reviews": 155,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Fanta Post Design is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 9,
    "name": "Fotografia Refrigerante",
    "category": "clothing",
    "price": 80,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Fotografia Refrigerante.jpg",
    "rating": 4.8,
    "reviews": 170,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Fotografia Refrigerante is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 10,
    "name": "Glow With The Goodness Of S...",
    "category": "clothing",
    "price": 85,
    "originalPrice": 104,
    "badge": "sale",
    "image": "assets/Glow with the goodness of soft skin.jpg",
    "rating": 4.9,
    "reviews": 185,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Glow With The Goodness Of S... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 11,
    "name": "Nescafe Intense Coffee Drink",
    "category": "accessories",
    "price": 90,
    "originalPrice": null,
    "badge": "new",
    "image": "assets/Nescafe Intense Coffee Drink.jpg",
    "rating": 4.5,
    "reviews": 200,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Nescafe Intense Coffee Drink is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "One Size"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 12,
    "name": "Product Poster Design",
    "category": "clothing",
    "price": 95,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Product poster design.jpg",
    "rating": 4.6,
    "reviews": 215,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Product Poster Design is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 13,
    "name": "Prompt Design Creates Packa...",
    "category": "clothing",
    "price": 100,
    "originalPrice": 122,
    "badge": "sale",
    "image": "assets/Prompt Design Creates Packaging for Kasemrad Vitamin Mineral Water - World Brand Design Society.jpg",
    "rating": 4.7,
    "reviews": 230,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Prompt Design Creates Packa... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 14,
    "name": "Stylish Polo Shirts For Men...",
    "category": "clothing",
    "price": 105,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Stylish Polo Shirts for Men \ud83d\udc55 _ Casual & Smart Outfit Ideas 2026.jpg",
    "rating": 4.8,
    "reviews": 245,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Stylish Polo Shirts For Men... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 15,
    "name": "Uniforme Quirugico Violetta...",
    "category": "clothing",
    "price": 110,
    "originalPrice": null,
    "badge": null,
    "image": "assets/Uniforme Quirugico Violetta Antifluidos - FLAMINGO _ M.jpg",
    "rating": 4.9,
    "reviews": 260,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Uniforme Quirugico Violetta... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 16,
    "name": "Women\u2019S Scrubs And Medical ...",
    "category": "clothing",
    "price": 115,
    "originalPrice": 140,
    "badge": "sale",
    "image": "assets/Women\u2019s Scrubs and Medical Apparel _ FIGS.jpg",
    "rating": 4.5,
    "reviews": 275,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Women\u2019S Scrubs And Medical ... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 17,
    "name": "Download (1)",
    "category": "clothing",
    "price": 120,
    "originalPrice": null,
    "badge": null,
    "image": "assets/download (1).jpg",
    "rating": 4.6,
    "reviews": 290,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Download (1) is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 18,
    "name": "Download",
    "category": "clothing",
    "price": 125,
    "originalPrice": null,
    "badge": null,
    "image": "assets/download.jpg",
    "rating": 4.7,
    "reviews": 305,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Download is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 19,
    "name": "Fanta Product Social Media ...",
    "category": "clothing",
    "price": 130,
    "originalPrice": 158,
    "badge": "sale",
    "image": "assets/fanta product social media poster design _ Graphic_2.jpg",
    "rating": 4.8,
    "reviews": 320,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Fanta Product Social Media ... is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 20,
    "name": "Modern Headfones",
    "category": "accessories",
    "price": 135,
    "originalPrice": null,
    "badge": null,
    "image": "assets/modern headfones.jpg",
    "rating": 4.9,
    "reviews": 335,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Modern Headfones is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "One Size"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 21,
    "name": "Old Money Shirt \u269c\ufe0f",
    "category": "clothing",
    "price": 140,
    "originalPrice": null,
    "badge": "new",
    "image": "assets/old money shirt \u269c\ufe0f.jpg",
    "rating": 4.5,
    "reviews": 350,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Old Money Shirt \u269c\ufe0f is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 22,
    "name": "Purple",
    "category": "clothing",
    "price": 145,
    "originalPrice": 176,
    "badge": "sale",
    "image": "assets/purple.jpg",
    "rating": 4.6,
    "reviews": 365,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Purple is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 23,
    "name": "Red 1",
    "category": "clothing",
    "price": 150,
    "originalPrice": null,
    "badge": null,
    "image": "assets/red_1.jpg",
    "rating": 4.7,
    "reviews": 380,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. Red 1 is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  },
  {
    "id": 24,
    "name": "\u041a\u0440\u043e\u043a\u0441\u044b \u0418\u043d\u0444\u043e\u0433\u0440\u0430\u0444\u0438\u043a\u0430",
    "category": "shoes",
    "price": 155,
    "originalPrice": null,
    "badge": null,
    "image": "assets/\u041a\u0440\u043e\u043a\u0441\u044b \u0418\u043d\u0444\u043e\u0433\u0440\u0430\u0444\u0438\u043a\u0430.jpg",
    "rating": 4.8,
    "reviews": 395,
    "desc": "Elevate your lifestyle with this unique piece. Premium quality meets exceptional design. \u041a\u0440\u043e\u043a\u0441\u044b \u0418\u043d\u0444\u043e\u0433\u0440\u0430\u0444\u0438\u043a\u0430 is curated to provide the perfect balance of aesthetic appeal and everyday functionality.",
    "sizes": [
      "UK7",
      "UK8",
      "UK9"
    ],
    "features": [
      "Premium Quality",
      "Durable Material",
      "Exceptional Design"
    ]
  }
];

const colorThief = new ColorThief();

function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100) + '%', l: Math.round(l * 100) + '%' };
}


/* ============================================================
   2. STATE
   ============================================================ */

const State = {
  currentPage: 'home',
  currentProduct: null,
  currentPalette: null,
  cart: [],
  filters: { category: 'all' },
  sortBy: 'default',
  selectedSize: null,
  qty: 1,
  darkMode: false,
  wishlist: new Set(),
};

/* ============================================================
   3. THEME ENGINE — Dynamic Color System
   ============================================================ */

const ThemeEngine = {
  applyPalette(palette) {
    if (!palette || palette.length === 0) return;
    State.currentPalette = palette;

    const root = document.documentElement;
    
    // Main accent
    const hsl1 = rgbToHsl(palette[0][0], palette[0][1], palette[0][2]);
    root.style.setProperty('--accent-h', hsl1.h);
    root.style.setProperty('--accent-s', hsl1.s);
    root.style.setProperty('--accent-l', hsl1.l);

    root.style.setProperty('--accent', `hsl(${hsl1.h}, ${hsl1.s}, ${hsl1.l})`);
    root.style.setProperty('--accent-soft', `hsl(${hsl1.h}, ${hsl1.s}, 70%)`);
    root.style.setProperty('--accent-deep', `hsl(${hsl1.h}, ${hsl1.s}, 40%)`);
    root.style.setProperty('--accent-glow', `hsla(${hsl1.h}, ${hsl1.s}, ${hsl1.l}, 0.35)`);
    root.style.setProperty('--accent-glass', `hsla(${hsl1.h}, ${hsl1.s}, ${hsl1.l}, 0.12)`);
    root.style.setProperty('--accent-border', `hsla(${hsl1.h}, ${hsl1.s}, ${hsl1.l}, 0.3)`);

    // Gradient background if enough colors
    if (palette.length >= 3) {
      const hsl2 = rgbToHsl(palette[1][0], palette[1][1], palette[1][2]);
      const hsl3 = rgbToHsl(palette[2][0], palette[2][1], palette[2][2]);
      
      const orb1 = document.querySelector('.orb-1');
      const orb2 = document.querySelector('.orb-2');
      const orb3 = document.querySelector('.orb-3');
      
      if (orb1) orb1.style.background = `radial-gradient(circle, hsl(${hsl1.h}, ${hsl1.s}, ${hsl1.l}), transparent)`;
      if (orb2) orb2.style.background = `radial-gradient(circle, hsl(${hsl2.h}, ${hsl2.s}, ${hsl2.l}), transparent)`;
      if (orb3) orb3.style.background = `radial-gradient(circle, hsl(${hsl3.h}, ${hsl3.s}, ${hsl3.l}), transparent)`;
    }
  },

  extractAndApply(imgElement) {
    try {
      if(imgElement.complete) {
          const palette = colorThief.getPalette(imgElement, 3);
          if (palette) this.applyPalette(palette);
      } else {
          imgElement.addEventListener('load', () => {
              const palette = colorThief.getPalette(imgElement, 3);
              if (palette) this.applyPalette(palette);
          });
      }
    } catch(e) {
      console.warn('ColorThief failed:', e);
    }
  },

  toggleDarkMode() {
    State.darkMode = !State.darkMode;
    document.documentElement.setAttribute('data-theme', State.darkMode ? 'dark' : 'light');
    localStorage.setItem('aura-theme', State.darkMode ? 'dark' : 'light');
  },

  loadSavedTheme() {
    const saved = localStorage.getItem('aura-theme');
    if (saved === 'dark') {
      State.darkMode = true;
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }
};

/* ============================================================
   4. ROUTER — SPA Page Navigation
   ============================================================ */

const Router = {
  navigate(page, productId = null) {
    // Hide current page
    document.querySelectorAll('.page').forEach(p => {
      p.classList.remove('active');
      p.style.display = 'none';
    });

    const targetPage = document.getElementById(`page-${page}`);
    if (!targetPage) return;

    // Show target page with animation
    targetPage.style.display = 'block';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        targetPage.classList.add('active');
      });
    });

    State.currentPage = page;

    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.page === page);
    });

    // Page-specific init
    if (page === 'home') {
      ScrollReveal.refresh();
      CounterAnimation.init();
    } else if (page === 'shop') {
      ShopPage.render();
      ScrollReveal.refresh();
    } else if (page === 'product' && productId) {
      ProductDetail.render(productId);
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

/* ============================================================
   5. PRODUCT HELPERS
   ============================================================ */

const ProductUtils = {
  createPlaceholder(product, height = null) {
    const style = height ? `height:${height}px;` : '';
    return `
      <div class="product-placeholder" style="${style}">
        <img src="${product.image}" class="product-real-image" alt="${product.name}" crossorigin="anonymous" />
      </div>`;
  },

  formatPrice(price) {
    return `$${price}`;
  },

  getStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '★'.repeat(full);
    if (half) stars += '☆';
    return stars.padEnd(5, '☆');
  }
};

/* ============================================================
   6. PRODUCT CARD FACTORY
   ============================================================ */

const CardFactory = {
  create(product, index = 0) {
    const isWished = State.wishlist.has(product.id);

    let badgeHtml = '';
    if (product.badge) {
      const cls = product.badge === 'sale' ? ' sale' : product.badge === 'new' ? ' new' : '';
      badgeHtml = `<div class="card-badge${cls}">${product.badge}</div>`;
    }

    const priceHtml = product.originalPrice
      ? `${ProductUtils.formatPrice(product.price)}<span style="font-size:0.8rem;text-decoration:line-through;color:var(--text-tertiary);margin-left:0.4rem;font-weight:400">${ProductUtils.formatPrice(product.originalPrice)}</span>`
      : ProductUtils.formatPrice(product.price);

    const card = document.createElement('article');
    card.className = 'product-card reveal';
    card.style.transitionDelay = `${index * 60}ms`;
    card.dataset.productId = product.id;
    card.dataset.category = product.category;
    card.innerHTML = `
      <div class="card-img">
        <div class="card-img-inner">
          ${ProductUtils.createPlaceholder(product)}
        </div>
        ${badgeHtml}
        <div class="card-actions">
          <button class="card-quick-add" data-id="${product.id}">Quick Add</button>
          <button class="card-wishlist${isWished ? ' liked' : ''}" data-id="${product.id}" title="Wishlist">${isWished ? '♥' : '♡'}</button>
        </div>
      </div>
      <div class="card-content">
        <div class="card-category">${product.category}</div>
        <div class="card-name">${product.name}</div>
        <div class="card-desc" style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.8rem; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis;">${product.desc}</div>
        <div class="card-footer">
          <div class="card-price">${priceHtml}</div>
        </div>
      </div>`;

    // Events
    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-quick-add') || e.target.closest('.card-wishlist')) return;
      ThemeEngine.extractAndApply(card.querySelector('img'));
      Router.navigate('product', product.id);
    });

    card.querySelector('.card-quick-add').addEventListener('click', (e) => {
      e.stopPropagation();
      Cart.add(product, product.sizes[0] || 'One Size', 1);
      ThemeEngine.extractAndApply(card.querySelector('img'));
    });

    card.querySelector('.card-wishlist').addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      if (State.wishlist.has(product.id)) {
        State.wishlist.delete(product.id);
        btn.textContent = '♡';
        btn.classList.remove('liked');
      } else {
        State.wishlist.add(product.id);
        btn.textContent = '♥';
        btn.classList.add('liked');
      }
    });

    // 3D tilt effect
    TiltEffect.attach(card);

    // Hover — update accent color preview
    card.addEventListener('mouseenter', () => {
      ThemeEngine.extractAndApply(card.querySelector('img'));
    });

    return card;
  }
};

/* ============================================================
   7. HOME PAGE
   ============================================================ */

const HomePage = {
  init() {
    this.renderFeatured();
    this.renderPalette();
  },

  renderFeatured() {
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const featured = PRODUCTS.slice(0, 8);
    featured.forEach((p, i) => {
      grid.appendChild(CardFactory.create(p, i));
    });
  },

  renderPalette() {
    // Dynamic palette, feature removed.
    const ring = document.getElementById('paletteRing');
    if (ring) {
        ring.innerHTML = '<div style="font-size: 0.9rem; color: var(--text-secondary);">Dynamic color palettes extracted live from our product photos.</div>';
    }
  }
};

/* ============================================================
   8. SHOP PAGE
   ============================================================ */

const ShopPage = {
  init() {
    this.setupFilters();
    this.setupSort();
  },

  setupFilters() {
    // Category filters
    document.querySelectorAll('[data-filter="category"]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-filter="category"]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        State.filters.category = btn.dataset.value;
        this.render();
      });
    });

    // Color filters
    const colorContainer = document.getElementById('colorFilters');
    if (!colorContainer) return;
    colorContainer.innerHTML = '';

    // "All" button
    const allBtn = document.createElement('button');
    allBtn.className = 'color-filter-all active';
    allBtn.textContent = 'All';
    allBtn.addEventListener('click', () => {
      document.querySelectorAll('.color-filter-dot').forEach(d => d.classList.remove('active'));
      allBtn.classList.add('active');
      State.filters.color = 'all';
      this.render();
    });
    colorContainer.appendChild(allBtn);

    COLOR_PALETTES.forEach(palette => {
      const dot = document.createElement('button');
      dot.className = 'color-filter-dot';
      dot.style.background = palette.hex;
      dot.title = palette.name;
      dot.dataset.colorId = palette.id;
      dot.addEventListener('click', () => {
        document.querySelectorAll('.color-filter-dot').forEach(d => d.classList.remove('active'));
        allBtn.classList.remove('active');
        dot.classList.add('active');
        State.filters.color = palette.id;
        ThemeEngine.applyColor(palette);
        this.render();
      });
      colorContainer.appendChild(dot);
    });
  },

  setupSort() {
    const select = document.getElementById('sortSelect');
    if (!select) return;
    select.addEventListener('change', () => {
      State.sortBy = select.value;
      this.render();
    });
  },

  getFilteredProducts() {
    let products = [...PRODUCTS];

    // Category filter
    if (State.filters.category !== 'all') {
      products = products.filter(p => p.category === State.filters.category);
    }

    // Sort
    switch (State.sortBy) {
      case 'price-asc':  products.sort((a, b) => a.price - b.price); break;
      case 'price-desc': products.sort((a, b) => b.price - a.price); break;
      case 'name':       products.sort((a, b) => a.name.localeCompare(b.name)); break;
    }

    return products;
  },

  render() {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('productCount');
    if (!grid) return;

    const filtered = this.getFilteredProducts();

    // Update count
    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;
    }

    // Animate out existing cards
    const existing = grid.querySelectorAll('.product-card');
    existing.forEach(card => {
      card.classList.add('filtered-out');
    });

    // Render new cards after short delay
    setTimeout(() => {
      grid.innerHTML = '';
      filtered.forEach((p, i) => {
        grid.appendChild(CardFactory.create(p, i));
      });
      ScrollReveal.refresh();
    }, 180);
  }
};

/* ============================================================
   9. PRODUCT DETAIL PAGE
   ============================================================ */

const ProductDetail = {
  render(productId) {
    const product = PRODUCTS.find(p => p.id === parseInt(productId));
    if (!product) return;

    State.currentProduct = product;
    State.selectedSize = product.sizes ? product.sizes[0] : null;
    State.qty = 1;

    // Update breadcrumb
    const breadcrumb = document.getElementById('breadcrumbProduct');
    if (breadcrumb) breadcrumb.textContent = product.name;

    const container = document.getElementById('productDetail');
    if (!container) return;

    // Build size buttons
    const sizesHtml = product.sizes ? product.sizes.map((size, i) => {
      const active = size === State.selectedSize ? ' active' : '';
      return `<button class="pd-size-btn${active}" data-size="${size}">${size}</button>`;
    }).join('') : '';

    // Build features
    const featuresHtml = product.features ? product.features.map(f => `
      <div class="pd-feature">
        <div class="pd-feature-icon">✦</div>
        <div class="pd-feature-text">
          <strong>${f}</strong>
        </div>
      </div>`).join('') : '';

    const originalPriceHtml = product.originalPrice
      ? `<span class="pd-price-orig">${ProductUtils.formatPrice(product.originalPrice)}</span>` : '';

    container.innerHTML = `
      <div class="pd-gallery reveal">
        <div class="pd-main-img">
          ${ProductUtils.createPlaceholder(product)}
        </div>
      </div>

      <div class="pd-info reveal">
        <div class="pd-category">${product.category}</div>
        <h1 class="pd-name">${product.name}</h1>

        <div class="pd-rating">
          <span class="pd-stars">${ProductUtils.getStars(product.rating)}</span>
          <span class="pd-reviews">${product.rating} · ${product.reviews} reviews</span>
        </div>

        <div class="pd-price">
          ${ProductUtils.formatPrice(product.price)}
          ${originalPriceHtml}
        </div>

        <p class="pd-desc">${product.desc}</p>

        <!-- Size -->
        <div class="pd-option-group">
          <div class="pd-option-label">
            Size: <span class="pd-option-value" id="pdSizeName">${State.selectedSize}</span>
          </div>
          <div class="pd-sizes">${sizesHtml}</div>
        </div>

        <!-- Quantity -->
        <div class="pd-option-group">
          <div class="pd-option-label">Quantity</div>
          <div class="pd-qty">
            <button class="qty-btn" id="qtyMinus">−</button>
            <span class="qty-num" id="qtyNum">1</span>
            <button class="qty-btn" id="qtyPlus">+</button>
          </div>
        </div>

        <!-- Add to Cart -->
        <div class="pd-add-cart">
          <button class="btn btn-primary" id="pdAddCart">Add to Cart</button>
          <button class="btn btn-outline" id="pdWishlist">${State.wishlist.has(product.id) ? '♥ Saved' : '♡ Save'}</button>
        </div>

        <!-- Features -->
        <div class="pd-features">${featuresHtml}</div>
      </div>`;

    // Bind events
    this.bindEvents(product);

    // Trigger reveal
    setTimeout(() => {
      container.querySelectorAll('.reveal').forEach(el => {
        el.classList.add('visible');
      });
    }, 100);
  },

  bindEvents(product) {
    const container = document.getElementById('productDetail');
    if (!container) return;

    // Size selection
    container.querySelectorAll('.pd-size-btn').forEach(btn => {
      if (btn.disabled) return;
      btn.addEventListener('click', () => {
        container.querySelectorAll('.pd-size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        State.selectedSize = btn.dataset.size;
        const label = document.getElementById('pdSizeName');
        if (label) label.textContent = State.selectedSize;
      });
    });

    // Quantity
    const qtyNum = document.getElementById('qtyNum');
    document.getElementById('qtyMinus')?.addEventListener('click', () => {
      if (State.qty > 1) { State.qty--; if (qtyNum) qtyNum.textContent = State.qty; }
    });
    document.getElementById('qtyPlus')?.addEventListener('click', () => {
      if (State.qty < 10) { State.qty++; if (qtyNum) qtyNum.textContent = State.qty; }
    });

    // Add to cart
    document.getElementById('pdAddCart')?.addEventListener('click', () => {
      Cart.add(product, State.selectedSize, State.qty);
    });

    // Wishlist
    document.getElementById('pdWishlist')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (State.wishlist.has(product.id)) {
        State.wishlist.delete(product.id);
        btn.textContent = '♡ Save';
      } else {
        State.wishlist.add(product.id);
        btn.textContent = '♥ Saved';
      }
    });
  }
};

/* ============================================================
   10. CART
   ============================================================ */

const Cart = {
  add(product, size, qty = 1) {
    const key = `${product.id}-${size}`;
    const existing = State.cart.find(i => i.key === key);

    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      State.cart.push({
        key, id: product.id, name: product.name,
        price: product.price, size,
        qty, image: product.image
      });
    }

    this.persist();
    this.updateBadge();
    Toast.show(`${product.name} added to cart`);
  },

  remove(key) {
    State.cart = State.cart.filter(i => i.key !== key);
    this.persist();
    this.updateBadge();
    this.renderSidebar();
  },

  updateQty(key, delta) {
    const item = State.cart.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, Math.min(10, item.qty + delta));
    if (item.qty === 0) this.remove(key);
    else {
      this.persist();
      this.updateBadge();
      this.renderSidebar();
    }
  },

  getTotal() {
    return State.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  },

  getCount() {
    return State.cart.reduce((sum, i) => sum + i.qty, 0);
  },

  updateBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const count = this.getCount();
    badge.textContent = count;
    badge.classList.toggle('visible', count > 0);
  },

  renderSidebar() {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');
    if (!container) return;

    if (State.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛍</div>
          <p>Your cart is empty</p>
          <button class="btn btn-outline" id="cartShopBtn">Browse Shop</button>
        </div>`;
      document.getElementById('cartShopBtn')?.addEventListener('click', () => {
        this.closeSidebar();
        Router.navigate('shop');
      });
      if (footer) footer.innerHTML = '';
      return;
    }

    container.innerHTML = State.cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      return `
        <div class="cart-item" data-key="${item.key}">
          <div class="cart-item-img">
            ${product ? ProductUtils.createPlaceholder(product) : ''}
          </div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-meta">
              ${item.size ? item.size : ''}
            </div>
            <div class="cart-item-price">${ProductUtils.formatPrice(item.price * item.qty)}</div>
          </div>
          <div class="cart-item-actions">
            <div class="cart-item-qty">
              <button data-key="${item.key}" data-delta="-1">−</button>
              <span>${item.qty}</span>
              <button data-key="${item.key}" data-delta="1">+</button>
            </div>
            <button class="cart-item-remove" data-remove="${item.key}">Remove</button>
          </div>
        </div>`;
    }).join('');

    // Bind qty/remove events
    container.querySelectorAll('[data-delta]').forEach(btn => {
      btn.addEventListener('click', () => this.updateQty(btn.dataset.key, parseInt(btn.dataset.delta)));
    });
    container.querySelectorAll('[data-remove]').forEach(btn => {
      btn.addEventListener('click', () => this.remove(btn.dataset.remove));
    });

    if (footer) {
      footer.innerHTML = `
        <div class="cart-subtotal">
          <span>Subtotal (${this.getCount()} items)</span>
          <span>${ProductUtils.formatPrice(this.getTotal())}</span>
        </div>
        <div class="cart-note">Taxes and shipping calculated at checkout</div>
        <button class="btn btn-primary cart-checkout">Checkout</button>`;
    }
  },

  openSidebar() {
    this.renderSidebar();
    document.getElementById('cartSidebar')?.classList.add('open');
    document.getElementById('cartOverlay')?.classList.add('visible');
    document.body.style.overflow = 'hidden';
  },

  closeSidebar() {
    document.getElementById('cartSidebar')?.classList.remove('open');
    document.getElementById('cartOverlay')?.classList.remove('visible');
    document.body.style.overflow = '';
  },

  persist() {
    try {
      localStorage.setItem('aura-cart', JSON.stringify(State.cart));
    } catch (e) {}
  },

  load() {
    try {
      const saved = localStorage.getItem('aura-cart');
      if (saved) {
        State.cart = JSON.parse(saved);
        this.updateBadge();
      }
    } catch (e) {}
  }
};

/* ============================================================
   11. TOAST NOTIFICATIONS
   ============================================================ */

const Toast = {
  timer: null,

  show(msg) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toastMsg');
    if (!toast || !msgEl) return;

    msgEl.textContent = msg;
    toast.classList.add('show');

    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
};

/* ============================================================
   12. SCROLL REVEAL — IntersectionObserver
   ============================================================ */

const ScrollReveal = {
  observer: null,

  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve — allows re-trigger if needed
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    this.refresh();
  },

  refresh() {
    // Observe all .reveal elements not yet visible
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      if (this.observer) this.observer.observe(el);
    });
  }
};

/* ============================================================
   13. 3D TILT EFFECT
   ============================================================ */

const TiltEffect = {
  attach(card) {
    let rafId = null;
    let isHovered = false;

    card.addEventListener('mousemove', (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 to 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const rotateX = y * -10;  // degrees
        const rotateY = x * 10;

        card.style.transform = `
          translateY(-8px)
          perspective(800px)
          rotateX(${rotateX}deg)
          rotateY(${rotateY}deg)
          translateZ(0)
        `;
      });
    });

    card.addEventListener('mouseleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.style.transform = '';
      card.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
      setTimeout(() => { card.style.transition = ''; }, 400);
    });
  }
};

/* ============================================================
   14. CUSTOM CURSOR
   ============================================================ */

const Cursor = {
  cursor: null,
  dot: null,
  mouseX: 0, mouseY: 0,
  cursorX: 0, cursorY: 0,
  dotX: 0, dotY: 0,

  init() {
    this.cursor = document.getElementById('cursor');
    this.dot = document.getElementById('cursorDot');
    if (!this.cursor || !this.dot) return;

    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
    });

    // Hover states
    document.addEventListener('mouseover', (e) => {
      const hoverable = e.target.closest('button, a, .product-card, .palette-swatch, .chip, .color-filter-dot, .pd-size-btn, .pd-color-btn, .pd-thumb');
      if (hoverable) document.body.classList.add('cursor-hover');
    });

    document.addEventListener('mouseout', (e) => {
      const hoverable = e.target.closest('button, a, .product-card, .palette-swatch, .chip, .color-filter-dot, .pd-size-btn, .pd-color-btn, .pd-thumb');
      if (hoverable) document.body.classList.remove('cursor-hover');
    });

    this.animate();
  },

  animate() {
    // Smooth cursor following with lerp
    this.cursorX += (this.mouseX - this.cursorX) * 0.1;
    this.cursorY += (this.mouseY - this.cursorY) * 0.1;

    // Dot follows more quickly
    this.dotX += (this.mouseX - this.dotX) * 0.4;
    this.dotY += (this.mouseY - this.dotY) * 0.4;

    if (this.cursor) {
      this.cursor.style.left = `${this.cursorX}px`;
      this.cursor.style.top = `${this.cursorY}px`;
    }
    if (this.dot) {
      this.dot.style.left = `${this.dotX}px`;
      this.dot.style.top = `${this.dotY}px`;
    }

    requestAnimationFrame(() => this.animate());
  }
};

/* ============================================================
   15. COUNTER ANIMATION (Stats section)
   ============================================================ */

const CounterAnimation = {
  init() {
    const counters = document.querySelectorAll('.stat-num[data-count]');
    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.count === '99' ? '%' : '+';
        this.animateCounter(el, 0, target, 1400, suffix);
        observer.unobserve(el);
      });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
  },

  animateCounter(el, start, end, duration, suffix = '+') {
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (end - start) * eased);
      el.textContent = value + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }
};

/* ============================================================
   16. PARALLAX (Hero orbs)
   ============================================================ */

const Parallax = {
  init() {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const orb1 = document.querySelector('.orb-1');
        const orb2 = document.querySelector('.orb-2');
        const orb3 = document.querySelector('.orb-3');

        if (orb1) orb1.style.transform = `translateY(${scrollY * 0.15}px)`;
        if (orb2) orb2.style.transform = `translateY(${scrollY * -0.1}px)`;
        if (orb3) orb3.style.transform = `translateY(${scrollY * 0.08}px)`;

        ticking = false;
      });
    }, { passive: true });
  }
};

/* ============================================================
   17. NAVBAR
   ============================================================ */

const Navbar = {
  init() {
    let lastY = 0;
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (navbar) navbar.classList.toggle('scrolled', y > 40);
      lastY = y;
    }, { passive: true });

    // Mobile hamburger
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger?.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks?.classList.toggle('open');
    });

    // Close nav when link is clicked
    navLinks?.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger?.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }
};

/* ============================================================
   18. EVENT DELEGATION — Global click handlers
   ============================================================ */

function bindGlobalEvents() {
  // Page navigation via data-page attribute
  document.addEventListener('click', (e) => {
    const pageTarget = e.target.closest('[data-page]');
    if (pageTarget) {
      e.preventDefault();
      const page = pageTarget.dataset.page;
      const scroll = pageTarget.dataset.scroll;
      Router.navigate(page);

      if (scroll) {
        setTimeout(() => {
          const el = document.getElementById(scroll);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 400);
      }
    }
  });

  // Dark mode toggle
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    ThemeEngine.toggleDarkMode();
  });

  // Cart open/close
  document.getElementById('cartToggle')?.addEventListener('click', () => {
    Cart.openSidebar();
  });

  document.getElementById('cartClose')?.addEventListener('click', () => {
    Cart.closeSidebar();
  });

  document.getElementById('cartOverlay')?.addEventListener('click', () => {
    Cart.closeSidebar();
  });

  // Keyboard: ESC closes cart and mobile menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      Cart.closeSidebar();
      document.getElementById('hamburger')?.classList.remove('open');
      document.getElementById('navLinks')?.classList.remove('open');
    }
  });
}

/* ============================================================
   19. BOOTSTRAP — Init everything
   ============================================================ */

function init() {
  // 1. Load persisted data
  ThemeEngine.loadSavedTheme();
  Cart.load();

  // 2. Apply default accent color (extracted from hero image)
  const heroImg = document.querySelector('.hero-product-img .product-real-image');
  if (heroImg) {
    ThemeEngine.extractAndApply(heroImg);
  }

  // 3. Init subsystems
  Cursor.init();
  Navbar.init();
  Parallax.init();
  ScrollReveal.init();
  CounterAnimation.init();

  // 4. Init pages
  HomePage.init();
  ShopPage.init();
  ShopPage.render();

  // 5. Bind global events
  bindGlobalEvents();

  // 6. Show home page
  Router.navigate('home');

  // 7. Trigger initial reveals for hero (handled by CSS animation)
  // The .hero .reveal elements use CSS animation-delay, not IntersectionObserver

  console.log('🌟 AURA initialized. Welcome to the future of shopping.');
}

// Run when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}