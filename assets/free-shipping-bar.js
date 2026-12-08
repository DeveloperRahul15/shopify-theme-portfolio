// Re-renders the free-shipping bar after cart changes without a page reload.
// Listens for the cart:updated event your cart drawer dispatches with the new cart JSON.
class FreeShippingBar extends HTMLElement {
  connectedCallback() {
    this.onCartUpdate = (event) => this.render(event.detail?.cart);
    document.addEventListener('cart:updated', this.onCartUpdate);
  }

  disconnectedCallback() {
    document.removeEventListener('cart:updated', this.onCartUpdate);
  }

  render(cart) {
    if (!cart) return;
    const threshold = Number(this.dataset.threshold);
    const remaining = threshold - cart.total_price;
    const progress = Math.min(100, Math.round((cart.total_price / threshold) * 100));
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
