import loginPage from "/cypress/support/pageObjects/LoginPage";
import directoryPage from "/cypress/support/pageObjects/ForgotPasswordPage";
import loginData from "/cypress/fixtures/loginData.js";
import directoryData from "/cypress/fixtures/directoryData.js";

const loginSuccess = () => {
  loginPage.visit();

  cy.intercept(
    "GET",
    "**/web/index.php/api/v2/dashboard/employees/action-summary*"
  ).as("dashboard");

  loginPage.typeUsername(loginData.validUser.username);
  loginPage.typePassword(loginData.validUser.password);
  loginPage.clickLogin();

  cy.wait("@dashboard").its("response.statusCode").should("eq", 200);
  cy.url().should("include", "/dashboard");
};

describe("OrangeHRM - Directory Menu (POM + Intercept) - Azriel FachrulRezy", () => {
  beforeEach(() => {
    loginSuccess();

    cy.intercept("GET", "**/api/v2/directory/employees*").as("directory");
    directoryPage.openDirectory();

    cy.wait("@directory").its("response.statusCode").should("eq", 200);
    directoryPage.verifyOnDirectoryPage();
  });

  it("TC12 - Berhasil membuka halaman Directory (intercept)", () => {
    directoryPage.elements.headerTitle().should("contain.text", "Directory");
  });

  it("TC13 - Pencarian nama valid menampilkan hasil", () => {
    directoryPage.typeName(directoryData.searchByNameValid.name);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  it("TC14 - Nama yang tidak ditemukan menampilkan pesan No Records Found", () => {
    directoryPage.typeName(directoryData.searchByNameInvalid.name);
    directoryPage.clickSearch();

    directoryPage.elements.noRecordMessage().should("be.visible");
  });

  it("TC15 - Filter berdasarkan Job Title", () => {
    directoryPage.selectJobTitle(directoryData.searchByJobTitle.jobTitle);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  it("TC16 - Filter berdasarkan Location", () => {
    directoryPage.selectLocation(directoryData.searchByLocation.location);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  it("TC17 - Kombinasi filter Name + Job Title", () => {
    directoryPage.typeName(directoryData.searchByNameValid.name);
    directoryPage.selectJobTitle(directoryData.searchByJobTitle.jobTitle);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  it("TC18 - Tombol Reset menghapus seluruh filter", () => {
    directoryPage.typeName(directoryData.searchByNameValid.name);
    directoryPage.selectJobTitle(directoryData.searchByJobTitle.jobTitle);
    directoryPage.selectLocation(directoryData.searchByLocation.location);

    directoryPage.clickReset();

    directoryPage.elements.nameInput().should("have.value", "");
    directoryPage.elements
      .jobTitleDropdown()
      .find(".oxd-select-text-input")
      .should("have.text", "Select");
    directoryPage.elements
      .locationDropdown()
      .find(".oxd-select-text-input")
      .should("have.text", "Select");
  });
});
