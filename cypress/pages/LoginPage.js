class LoginPage {
  get usernameInput() { return cy.get('[data-test="username"]'); }
  get passwordInput() { return cy.get('[data-test="password"]'); }
  get loginButton() { return cy.get('[data-test="login-button"]'); }
  get errorMessage() { return cy.get('[data-test="error"]'); }
  get logo() { return cy.get('.login_logo'); }

  visit() {
    cy.visit('/');
    return this;
  }

  typeUsername(username) {
    if (username) this.usernameInput.type(username);
    return this;
  }

  typePassword(password) {
    if (password) this.passwordInput.type(password, { log: false });
    return this;
  }

  submit() {
    this.loginButton.click();
    return this;
  }

  login(username, password) {
    this.typeUsername(username);
    this.typePassword(password);
    return this.submit();
  }
}

export default new LoginPage();
