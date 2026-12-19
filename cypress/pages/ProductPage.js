class ProductPage {
  get container() { return cy.get('[data-test="inventory-container"]'); }
  get name() { return cy.get('[data-test="inventory-item-name"]'); }
  get description() { return cy.get('[data-test="inventory-item-desc"]'); }
  get price() { return cy.get('[data-test="inventory-item-price"]'); }
  get image() { return cy.get('.inventory_details_img'); }
  get addToCartButton() { return cy.get('[data-test^="add-to-cart"]'); }
  get removeButton() { return cy.get('[data-test^="remove"]'); }
  get backButton() { return cy.get('[data-test="back-to-products"]'); }

  addToCart() {
    this.addToCartButton.click();
    return this;
  }

  backToProducts() {
    this.backButton.click();
    return this;
  }
}

export default new ProductPage();
