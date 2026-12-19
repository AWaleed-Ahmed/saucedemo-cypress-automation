class InventoryPage {
  get header() { return cy.get('[data-test="primary-header"]'); }
  get logo() { return cy.get('.app_logo'); }
  get title() { return cy.get('[data-test="title"]'); }
  get burgerMenuButton() { return cy.get('#react-burger-menu-btn'); }
  get cartLink() { return cy.get('[data-test="shopping-cart-link"]'); }
  get cartBadge() { return cy.get('[data-test="shopping-cart-badge"]'); }
  get sortDropdown() { return cy.get('[data-test="product-sort-container"]'); }
  get inventoryList() { return cy.get('[data-test="inventory-list"]'); }
  get items() { return cy.get('[data-test="inventory-item"]'); }
  get itemNames() { return cy.get('[data-test="inventory-item-name"]'); }
  get itemPrices() { return cy.get('[data-test="inventory-item-price"]'); }
  get logoutLink() { return cy.get('[data-test="logout-sidebar-link"]'); }

  itemByName(name) {
    return cy.contains('[data-test="inventory-item"]', name);
  }

  openProduct(name) {
    cy.contains('[data-test="inventory-item-name"]', name).click();
    return this;
  }

  addToCart(name) {
    this.itemByName(name).find('button').click();
    return this;
  }

  sortBy(value) {
    this.sortDropdown.select(value);
    return this;
  }

  openMenu() {
    this.burgerMenuButton.click();
    return this;
  }
}

export default new InventoryPage();
