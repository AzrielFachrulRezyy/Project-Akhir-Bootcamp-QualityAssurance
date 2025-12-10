import loginPage from "/cypress/support/pageObjects/LoginPage";
import forgotPasswordPage from "/cypress/support/pageObjects/ForgotPasswordPage";
const loginData = require("/cypress/fixtures/loginData");

describe("OrangeHRM - Forgot Password (POM + Intercept) - Azriel FachrulRezy", () => {
  beforeEach(() => {
    loginPage.visit();
    loginPage.clickForgotPassword();
    forgotPasswordPage.verifyOnForgotPasswordPage();
  });

  // TC01
  it("TC01 - Berhasil masuk ke halaman Reset Password", () => {
    forgotPasswordPage.elements
      .pageTitle()
      .should("contain.text", "Reset Password");
    cy.url().should("include", "/requestPasswordResetCode");
  });

  // TC02
  it("TC02 - Reset password dengan username valid (intercept request)", () => {
    cy.intercept("GET", "**/auth/sendPasswordReset").as("resetReq");

    forgotPasswordPage.typeUsername(loginData.validUser.username);
    forgotPasswordPage.clickReset();

    cy.wait("@resetReq")
      .its("response.statusCode")
      .should("be.oneOf", [200, 302]);

    forgotPasswordPage.elements
      .successMessage()
      .should("contain.text", "Reset Password link sent successfully");
  });

  // TC03
  it("TC03 - Reset password gagal – username kosong", () => {
    forgotPasswordPage.elements.usernameInput().clear();
    forgotPasswordPage.clickReset();

    forgotPasswordPage.elements
      .errorMessage()
      .should("contain.text", "Required");
  });

  // TC04
  it("TC04 - Klik Cancel kembali ke halaman Login", () => {
    forgotPasswordPage.clickCancel();

    cy.url().should("include", "/auth/login");
    loginPage.elements.loginButton().should("be.visible");
  });

  // TC05
  it("TC05 - Placeholder username muncul dengan benar", () => {
    forgotPasswordPage.elements
      .usernameInput()
      .should("have.attr", "placeholder", "Username");
  });

  // TC06
  it("TC06 - Tombol Reset Password tampil dan aktif", () => {
    forgotPasswordPage.elements
      .resetButton()
      .should("be.visible")
      .and("not.be.disabled");
  });

  // TC07
  it("TC07 - Validasi minimal input username (cek input special char)", () => {
    forgotPasswordPage.typeUsername("!@#$%");
    forgotPasswordPage.clickReset();

    // validasi harus tetap redirect tetapi tidak men-trigger success message
    cy.url().should("include", "/sendPasswordReset");
  });
});
