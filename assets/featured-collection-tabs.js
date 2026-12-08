// Accessible tabs (WAI-ARIA tabs pattern): click, arrow keys, Home and End.
class CollectionTabs extends HTMLElement {
  connectedCallback() {
    this.tabs = [...this.querySelectorAll('[role="tab"]')];
    this.tabs.forEach((tab) => tab.addEventListener('click', () => this.select(tab)));
    this.querySelector('[role="tablist"]').addEventListener('keydown', (event) => this.onKeydown(event));
  }

  onKeydown(event) {
    const index = this.tabs.indexOf(document.activeElement);
    if (index === -1) return;
    const last = this.tabs.length - 1;
    const next = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.select(this.tabs[next]);
    this.tabs[next].focus();
  }

  select(selected) {
    this.tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.setAttribute('aria-selected', isSelected);
      tab.tabIndex = isSelected ? 0 : -1;
      this.querySelector(`#${tab.getAttribute('aria-controls')}`).hidden = !isSelected;
    });
  }
}

if (!customElements.get('collection-tabs')) customElements.define('collection-tabs', CollectionTabs);
