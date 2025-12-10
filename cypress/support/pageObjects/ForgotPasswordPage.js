class ForgotPasswordPage {
  elements = {
    usernameInput: () => cy.get('input[name="username"]'),
    resetButton: () => cy.get('button[type="submit"]'),
    cancelButton: () => cy.contains("Cancel"),
    pageTitle: () => cy.get(".orangehrm-forgot-password-title"),
    successMessage: () => cy.get(".oxd-text--h6"),
    errorMessage: () => cy.get(".oxd-input-field-error-message"),
  };

  verifyOnForgotPasswordPage() {
    cy.get(".orangehrm-forgot-password-title", { timeout: 10000 }).should(
      "contain.text",
      "Reset Password"
    );
  }

  typeUsername(username) {
    this.elements.usernameInput().clear().type(username);
  }

  clickReset() {
    this.elements.resetButton().click();
  }

  clickCancel() {
    this.elements.cancelButton().click();
  }
}

export default new ForgotPasswordPage();
