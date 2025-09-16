export class SmartTablePage {
  updateAge(age) {
    cy.get("tbody")
      .contains("tr", "Larry")
      .then((rowItem) => {
        cy.wrap(rowItem).find(".nb-edit").click();
        cy.wrap(rowItem).find('[placeholder="Age"]').clear().type(age);
        cy.wrap(rowItem).find(".nb-checkmark").click();
        cy.wrap(rowItem).find("td").eq(6).should("contain", age);
      });
  }
  addNewSmartRow(rowId, rowName, rowLastName, rowUserName, rowMail, rowAge) {
    cy.get("a .nb-plus").click();
    cy.get("thead")
      .find("tr")
      .eq(2)
      .then((rowItem) => {
        cy.wrap(rowItem).find('[ng-reflect-name="id"]').type(rowId);
        cy.wrap(rowItem).find('[ng-reflect-name="firstName"]').type(rowName);
        cy.wrap(rowItem).find('[ng-reflect-name="lastName"]').type(rowLastName);
        cy.wrap(rowItem).find('[ng-reflect-name="username"]').type(rowUserName);
        cy.wrap(rowItem).find('[ng-reflect-name="email"]').type(rowMail);
        cy.wrap(rowItem).find('[ng-reflect-name="age"]').type(rowAge);
        cy.wrap(rowItem).find(".nb-checkmark").click();
      });
    cy.get("tbody tr")
      .first()
      .find("td")
      .then((rowItem) => {
        cy.wrap(rowItem).eq(1).should("contain", rowId);
        cy.wrap(rowItem).eq(2).should("contain", rowName);
        cy.wrap(rowItem).eq(3).should("contain", rowLastName);
        cy.wrap(rowItem).eq(4).should("contain", rowUserName);
        cy.wrap(rowItem).eq(5).should("contain", rowMail);
        cy.wrap(rowItem).eq(6).should("contain", rowAge);
      });
  }
  deleteRow(rowNum) {
    cy.window().then((win) => {
      cy.stub(win, "confirm").as("confirmStub");
    });
    cy.get("tbody tr").eq(rowNum).find(".nb-trash").click();
    cy.get("@confirmStub").should("have.been.calledOnce"); // Check if it was called exactly once
    // Or, to check if it was called with specific arguments:
    cy.get("@confirmStub").should(
      "have.been.calledWith",
      "Are you sure you want to delete?"
    ); // Replace with the expected message
  }
}
export const onSmartTable = new SmartTablePage();
