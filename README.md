# Shopify Theme Portfolio — Rahul Choubey

Reusable Online Store 2.0 components I build on client stores, written for **Dawn**-based themes.
Each one is plain Liquid, CSS and a small native web component. No libraries or build step.

**Shopify Certified Senior Shopify Developer** · 5+ years · 20+ stores launched · 25+ projects

## Components

| Component | Files | What it does |
| --- | --- | --- |
| Collection tabs | `sections/featured-collection-tabs.liquid`, `assets/featured-collection-tabs.{js,css}` | A homepage section that shows products from several collections in tabs. Merchants add and rename tabs as blocks. Keyboard accessible (WAI-ARIA tabs pattern). |
| Free-shipping bar | `snippets/free-shipping-bar.liquid`, `assets/free-shipping-bar.{js,css}` | A cart progress bar toward free shipping. Updates live on Dawn's cart-update event (or a `cart:updated` event in other themes). |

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

| Project | Company | My work |
| --- | --- | --- |
| Keurig Alta | Publicis Sapient | Custom landing and content pages from design mockups with Liquid, JavaScript and OS 2.0 sections |
| Mindful Souls | VGL | Reusable theme sections, home/collection/product/landing page customization, app integrations and performance |
| [Max Warehouse](https://maxwarehouse.com) | Brainvire | Liquid cleanup, asset compression and lazy loading; redesigned home, product page and header navigation; Hotjar |
| [Kashkha](https://kashkha.com) | Brainvire | Shopify Markets currency and language switcher, country selector, RTL theme support, loyalty and wishlist apps |
| [Bruce Bolt](https://brucebolt.us) | Brainvire | Custom Liquid templates, advanced product filtering (JavaScript and tag logic) and a custom cart drawer |
| [Let's Be Healthy](https://letsbehealthy.com) | Brainvire | Landing pages with sections, custom mega menu, filtered categories, page speed and product-page SEO |
| Xtreme Soccer Online | Brainvire | Variants, metafields and size charts |
| Shop Milano | Brainvire | Dawn customization and sliders |
| Niiyaa | Create N Code | Razorpay/PayU payments, swatches and collection filters |

## Skills

Liquid · Online Store 2.0 (sections, blocks, JSON templates) · Dawn · Shopify Plus · Metafields · Shopify Markets ·
Shopify CLI · Theme Kit · Shopify APIs · JavaScript (ES6) · jQuery · HTML5 · CSS3 · Git/GitHub ·
Page-speed and SEO optimization · Familiar with React, GraphQL and Polaris
