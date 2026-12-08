# Shopify Theme Portfolio — Rahul Choubey

Reusable Online Store 2.0 components I build on client stores, written for **Dawn**-based themes.
Each one is plain Liquid, CSS and a small native web component. No libraries or build step.

**Shopify Certified Senior Shopify Developer** · 5+ years · 20+ stores launched · 25+ projects

## Components

| Component | Files | What it does |
| --- | --- | --- |
| Collection tabs | `sections/featured-collection-tabs.liquid`, `assets/featured-collection-tabs.{js,css}` | A homepage section that shows products from several collections in tabs. Merchants add and rename tabs as blocks. Keyboard accessible (WAI-ARIA tabs pattern). |
| Free-shipping bar | `snippets/free-shipping-bar.liquid`, `assets/free-shipping-bar.{js,css}` | A cart progress bar toward free shipping. Updates live when the cart drawer dispatches `cart:updated`. |

### Use in a Dawn theme

1. Copy the files into the same folders of your theme.
2. **Collection tabs:** in the theme editor, add the **Collection tabs** section and one tab block per collection.
3. **Free-shipping bar:** render it in `snippets/cart-drawer.liquid` or `sections/main-cart-items.liquid`, and load its assets:

   ```liquid
   {{ 'free-shipping-bar.css' | asset_url | stylesheet_tag }}
   <script src="{{ 'free-shipping-bar.js' | asset_url }}" defer></script>
   {% render 'free-shipping-bar', threshold: 999 %}
   ```

## Selected projects

| Project | Type | My work |
| --- | --- | --- |
| Keurig Alta (Publicis Sapient) | Shopify Plus | Storefront development as a contract developer |
| Mindful Souls (VGL) | Shopify | Theme build and customization |
| Max Warehouse | Shopify Plus, B2B | Custom theme features and product filters |
| Kashkha | International | Shopify Markets, multi-currency, multi-language and RTL |
| Bruce Bolt | Fashion | Theme customization and performance |
| Let's Be Healthy | Health | Custom sections and app integrations |
| Xtreme Soccer | Sports | Mega menu, filters and cart drawer |
| Shop Milano | Fashion | Theme customization |
| Niiyaa | Jewelry | Store build, Razorpay/PayU payments |

## Skills

Liquid · Online Store 2.0 (sections, blocks, JSON templates) · Dawn · Shopify Plus · Metafields · Shopify Markets ·
Shopify CLI · Theme Kit · Shopify APIs · JavaScript (ES6) · jQuery · HTML5 · CSS3 · Git/GitHub ·
Page-speed and SEO optimization · Familiar with React, GraphQL and Polaris
