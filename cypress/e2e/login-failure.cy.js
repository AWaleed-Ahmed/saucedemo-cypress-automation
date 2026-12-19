import LoginPage from '../pages/LoginPage';

describe('Login - failure scenarios', () => {
  let users;

  before(() => {
    cy.fixture('users').then((u) => (users = u));
  });

  beforeEach(() => {
    LoginPage.visit();
  });

  it('shows an error for a wrong password', () => {
    LoginPage.login(users.standard.username, 'wrong_password');
    LoginPage.errorMessage.should(
      'have.text',
      'Epic sadface: Username and password do not match any user in this service'
    );
    cy.url().should('not.include', 'inventory');
  });

  it('shows an error for a wrong username', () => {
    LoginPage.login('invalid_user', users.standard.password);
    LoginPage.errorMessage.should(
      'have.text',
      'Epic sadface: Username and password do not match any user in this service'
    );
  });

  it('shows an error when both fields are empty', () => {
    LoginPage.submit();
    LoginPage.errorMessage.should('have.text', 'Epic sadface: Username is required');
  });

  it('shows an error when only the password is empty', () => {
    LoginPage.login(users.standard.username, '');
    LoginPage.errorMessage.should('have.text', 'Epic sadface: Password is required');
  });

  it('shows an error when only the username is empty', () => {
    LoginPage.login('', users.standard.password);
    LoginPage.errorMessage.should('have.text', 'Epic sadface: Username is required');
  });

  it('blocks the locked-out user', () => {
    LoginPage.login(users.lockedOut.username, users.lockedOut.password);
    LoginPage.errorMessage.should(
      'have.text',
      'Epic sadface: Sorry, this user has been locked out.'
    );
    cy.url().should('not.include', 'inventory');
  });
});
