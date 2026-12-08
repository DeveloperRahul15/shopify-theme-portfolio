// Updates the free-shipping bar after cart changes without a page reload.
// In Dawn it listens to the theme's cart-update pub/sub event; in other themes,
// dispatch `cart:updated` on document with `{ detail: { cart } }`.
class FreeShippingBar extends HTMLElement {
  connectedCallback() {
    this.onCartUpdate = (event) => this.render(event.detail?.cart);
    document.addEventListener('cart:updated', this.onCartUpdate);
    if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
      this.unsubscribe = subscribe(PUB_SUB_EVENTS.cartUpdate, (event) => this.render(event.cartData));
    }
  }

  disconnectedCallback() {
    document.removeEventListener('cart:updated', this.onCartUpdate);
    this.unsubscribe?.();
  }

  render(cart) {
    if (!cart || typeof cart.total_price !== 'number') return;
    const threshold = Number(this.dataset.threshold);
    const remaining = threshold - cart.total_price;
    const progress = Math.min(100, Math.floor((cart.total_price / threshold) * 100));
    const format = (cents) =>
      new Intl.NumberFormat(document.documentElement.lang || undefined, {
        style: 'currency',
        currency: cart.currency,
      }).format(cents / 100);

    const text = this.querySelector('.free-shipping-bar__text');
    text.innerHTML =
      remaining > 0
        ? `You're <strong>${format(remaining)}</strong> away from free shipping`
        : "You've unlocked free shipping";
    this.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', progress);
    this.querySelector('.free-shipping-bar__fill').style.setProperty('--progress', `${progress}%`);
  }
}

if (!customElements.get('free-shipping-bar')) customElements.define('free-shipping-bar', FreeShippingBar);
