# SauceDemo Cypress Automation (Assignment 6)

End-to-end tests for https://www.saucedemo.com using Cypress, the Page Object Model and custom commands.

## Setup
Requires Node.js 18+.

```bash
npm install
npx cypress install   # downloads the Cypress binary if npm skipped its postinstall
```

## Run
```bash
npm run cy:open                                   # interactive runner (headed)
npm run cy:run                                    # headless, all specs
npx cypress run --headed --browser chrome         # headed run from the CLI
npx cypress run --spec cypress/e2e/login-failure.cy.js
```

## Structure
```
cypress.config.js          baseUrl, viewport, spec pattern
cypress/
  e2e/
    login-failure.cy.js        wrong password/username, empty fields, locked-out user
    login-success.cy.js        redirect, header/logo, product list, cart, burger menu, sort
    product-navigation.cy.js   names/prices, product page details, back to products
  pages/                   Page Objects (locators + actions)
    LoginPage.js  InventoryPage.js  ProductPage.js
  support/
    commands.js            cy.login, cy.loginAsStandardUser, cy.goToInventory,
                           cy.goToCart, cy.openProductByName, cy.addToCartByName
    e2e.js                 loads commands
  fixtures/
    users.json             credentials     products.json   expected product data
```

Specs hold only flow and assertions; locators (preferring `data-test` attributes) live in the page objects.
`cy.login` uses `cy.session` to cache the login across tests.

Note: SauceDemo returns HTTP 404 for direct loads of `/inventory.html` (it is a single-page app), so those visits use `failOnStatusCode: false`.
