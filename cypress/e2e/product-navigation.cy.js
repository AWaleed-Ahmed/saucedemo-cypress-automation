import InventoryPage from '../pages/InventoryPage';
import ProductPage from '../pages/ProductPage';

describe('Product navigation', () => {
  let products;

  before(() => {
    cy.fixture('products').then((p) => (products = p));
  });

  beforeEach(() => {
    cy.loginAsStandardUser();
  });

  it('lists all product names and prices', () => {
    InventoryPage.itemNames.should('have.length', products.length);
    products.forEach(({ name, price }) => {
      InventoryPage.itemByName(name).within(() => {
        cy.get('[data-test="inventory-item-price"]').should('have.text', price);
      });
    });
  });

  it('opens a product page and validates its details', () => {
    const product = products[0];
    InventoryPage.openProduct(product.name);
    cy.url().should('include', '/inventory-item.html');
    ProductPage.name.should('have.text', product.name);
    ProductPage.price.should('have.text', product.price);
    ProductPage.description.should('have.text', product.description);
    ProductPage.image.should('be.visible');
    ProductPage.addToCartButton.should('be.visible').and('have.text', 'Add to cart');
  });

  it('adds a product to the cart from its page', () => {
    InventoryPage.openProduct(products[1].name);
    ProductPage.addToCart();
    ProductPage.removeButton.should('be.visible');
    InventoryPage.cartBadge.should('have.text', '1');
  });

  it('goes back to the products list', () => {
    InventoryPage.openProduct(products[2].name);
    ProductPage.backToProducts();
    cy.url().should('include', '/inventory.html');
    InventoryPage.items.should('have.length', products.length);
  });

  it('adds a product to the cart via custom command', () => {
    cy.addToCartByName(products[4].name);
    InventoryPage.cartBadge.should('have.text', '1');
    cy.goToCart();
  });
});
