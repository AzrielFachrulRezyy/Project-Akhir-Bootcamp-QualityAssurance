import loginPage from "/cypress/support/pageObjects/LoginPage";
import directoryPage from "/cypress/support/pageObjects/DirectoryPage";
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

describe("Azriel FachrulRezy - Project Akhir - TC DIRECTORY (DASHBOARD)", () => {
  beforeEach(() => {
    loginSuccess();

    cy.intercept("GET", "**/api/v2/directory/employees*").as("directory");
    directoryPage.openDirectory();

    cy.wait("@directory").its("response.statusCode").should("eq", 200);
    directoryPage.verifyOnDirectoryPage();
  });

  // TC01
  it("TC01 - Berhasil membuka halaman Directory (intercept)", () => {
    directoryPage.elements.headerTitle().should("contain.text", "Directory");
  });

  // TC02
  it("TC02 - Pencarian nama valid menampilkan hasil", () => {
    directoryPage.typeName(directoryData.searchByNameValid.name);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  it("TC03 - Pencarian nama tidak case-sensitive (hasil tetap muncul)", () => {
    const nameLowerCase = directoryData.searchByNameValid.name.toLowerCase();

    directoryPage.typeName(nameLowerCase);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  // TC04
  it("TC04 - Filter berdasarkan Job Title", () => {
    directoryPage.selectJobTitle(directoryData.searchByJobTitle.jobTitle);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  // TC05
  it("TC05 - Filter berdasarkan Location", () => {
    directoryPage.selectLocation(directoryData.searchByLocation.location);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  // TC06
  it("TC06 - Kombinasi filter Name + Job Title", () => {
    directoryPage.typeName(directoryData.searchByNameValid.name);
    directoryPage.selectJobTitle(directoryData.searchByJobTitle.jobTitle);
    directoryPage.clickSearch();

    directoryPage.elements.resultCards().should("have.length.greaterThan", 0);
  });

  // TC07
  it("TC07 - Tombol Reset menghapus seluruh filter", () => {
    directoryPage.typeName(directoryData.searchByNameValid.name);
    directoryPage.selectJobTitle(directoryData.searchByJobTitle.jobTitle);
    directoryPage.selectLocation(directoryData.searchByLocation.location);

    directoryPage.clickReset();

    directoryPage.elements.nameInput().should("have.value", "");

    directoryPage.elements.jobTitleDropdown().should("contain.text", "Select");

    directoryPage.elements.locationDropdown().should("contain.text", "Select");
  });
});
