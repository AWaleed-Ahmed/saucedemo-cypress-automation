// Custom commands. Credentials come from cypress/fixtures/users.json.

// Logs in through the UI, cached with cy.session so repeat calls are fast.
Cypress.Commands.add('login', (username, password) => {
  cy.session(
    [username, password],
    () => {
      cy.visit('/');
      cy.get('[data-test="username"]').type(username);
      cy.get('[data-test="password"]').type(password, { log: false });
      cy.get('[data-test="login-button"]').click();
      cy.url().should('include', '/inventory.html');
    },
    {
      validate() {
        cy.getCookie('session-username').should('exist');
      },
    }
  );
});

Cypress.Commands.add('loginAsStandardUser', () => {
  cy.fixture('users').then(({ standard }) => {
    cy.login(standard.username, standard.password);
  });
  // SauceDemo answers direct page loads with 404 but still serves the SPA.
  cy.visit('/inventory.html', { failOnStatusCode: false });
});

Cypress.Commands.add('goToInventory', () => {
  cy.visit('/inventory.html', { failOnStatusCode: false });
  cy.url().should('include', '/inventory.html');
});

Cypress.Commands.add('goToCart', () => {
  cy.get('[data-test="shopping-cart-link"]').click();
  cy.url().should('include', '/cart.html');
});

Cypress.Commands.add('openProductByName', (name) => {
  cy.contains('[data-test="inventory-item-name"]', name).click();
  cy.url().should('include', '/inventory-item.html');
});

Cypress.Commands.add('addToCartByName', (name) => {
  cy.contains('[data-test="inventory-item"]', name).find('button').click();
});
