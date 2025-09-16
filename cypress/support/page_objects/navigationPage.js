function collapseMenuHandler(groupName) {
  cy.contains("a", groupName).then((menu) => {
    cy.wrap(menu)
      .find(".expand-state g g")
      .invoke("attr", "data-name")
      .then((attr) => {
        if (attr.includes("left")) {
          cy.wrap(menu).click();
        }
      });
  });
}

export class NavigationPage {
  signupLogin(){
    cy.contains('Signup / Login').click();
  }
  formLayoutsPage() {
    collapseMenuHandler("Forms");
    cy.contains("Form Layouts").click();
  }
  datePickerPage() {
    cy.wait(500);
    collapseMenuHandler("Forms");
    cy.contains("Datepicker").click();
  }
  toastrPage() {
    collapseMenuHandler("Modal & Overlays");
    cy.contains("Toastr").click();
  }
  smartTablePage() {
    collapseMenuHandler("Tables & Data");
    cy.contains("Smart Table").click();
  }
  toolTipPage() {
    collapseMenuHandler("Modal & Overlays");
    cy.contains("Tooltip").click();
  }
}

export const navigateTo = new NavigationPage();
