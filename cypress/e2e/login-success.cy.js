import LoginPage from '../pages/LoginPage';
import InventoryPage from '../pages/InventoryPage';

describe('Login - success and homepage validation', () => {
  beforeEach(() => {
    cy.fixture('users').then(({ standard }) => {
      LoginPage.visit();
      LoginPage.login(standard.username, standard.password);
    });
  });

  it('redirects to the inventory page', () => {
    cy.url().should('include', '/inventory.html');
    InventoryPage.title.should('have.text', 'Products');
  });

  it('shows the header and logo', () => {
    InventoryPage.header.should('be.visible');
    InventoryPage.logo.should('be.visible').and('have.text', 'Swag Labs');
  });

  it('shows the product list', () => {
    InventoryPage.inventoryList.should('be.visible');
    InventoryPage.items.should('have.length', 6);
  });

  it('shows the cart icon with no badge', () => {
    InventoryPage.cartLink.should('be.visible');
    InventoryPage.cartBadge.should('not.exist');
  });

  it('shows a working burger menu', () => {
    InventoryPage.burgerMenuButton.should('be.visible');
    InventoryPage.openMenu();
    InventoryPage.logoutLink.should('be.visible');
  });

  it('shows the sort dropdown with default option', () => {
    InventoryPage.sortDropdown.should('be.visible').and('have.value', 'az');
    InventoryPage.sortDropdown.find('option').should('have.length', 4);
  });

  it('can sort by price low to high', () => {
    InventoryPage.sortBy('lohi');
    InventoryPage.itemPrices.first().should('have.text', '$7.99');
  });

  it('can log out via the burger menu', () => {
    InventoryPage.openMenu();
    InventoryPage.logoutLink.click();
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });
});
