class DirectoryPage {
  elements = {
    menuDirectory: () => cy.contains("Directory"),
    headerTitle: () => cy.get(".oxd-topbar-header-breadcrumb > h6"),
    nameInput: () => cy.get('input[placeholder="Type for hints..."]'),
    jobTitleDropdown: () =>
      cy.get(".oxd-grid-item:nth-child(2) .oxd-select-text-input"),
    locationDropdown: () =>
      cy.get(".oxd-grid-item:nth-child(3) .oxd-select-text-input"),

    dropdownOptions: () => cy.get(".oxd-select-dropdown .oxd-select-option"),
    searchButton: () => cy.get("button[type='submit']"),
    resetButton: () => cy.contains("Reset"),
    resultCards: () => cy.get("div.orangehrm-directory-card"),
  };

  openDirectory() {
    this.elements.menuDirectory().click();

    cy.get(".oxd-topbar-header-breadcrumb > h6", { timeout: 10000 }).should(
      "contain.text",
      "Directory"
    );
  }

  verifyOnDirectoryPage() {
    this.elements.headerTitle().should("contain.text", "Directory");
  }

  typeName(name) {
    this.elements.nameInput().clear().type(name);
  }

  selectJobTitle(job) {
    this.elements.jobTitleDropdown().click();
    this.elements.dropdownOptions().contains(job).click();
  }

  selectLocation(location) {
    this.elements.locationDropdown().click();
    this.elements.dropdownOptions().contains(location).click();
  }

  clickSearch() {
    this.elements.searchButton().click();
  }

  clickReset() {
    this.elements.resetButton().click();
  }
}

export default new DirectoryPage();
