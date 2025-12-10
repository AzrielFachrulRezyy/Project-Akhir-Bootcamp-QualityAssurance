class LoginPage {
  elements = {
    username: () => cy.get('input[name="username"]'),
    password: () => cy.get('input[name="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
    forgotPasswordLink: () => cy.contains("Forgot your password?"),
    errorMessage: () => cy.get(".oxd-alert-content-text"),
    requiredMessage: () => cy.get(".oxd-input-field-error-message"),
  };

  visit() {
    cy.visit(
      "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login",
      {
        failOnStatusCode: false,
      }
    );

    cy.get('input[name="username"]', { timeout: 20000 }).should("be.visible");
  }

  typeUsername(username) {
    this.elements.username().clear().type(username);
  }

  typePassword(password) {
    this.elements.password().clear().type(password);
  }

  clickLogin() {
    this.elements.loginButton().click();
  }

  clickForgotPassword() {
    this.elements.forgotPasswordLink().click();
  }
}

export default new LoginPage();
