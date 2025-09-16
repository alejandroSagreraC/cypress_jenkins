import { navigateTo } from "../support/page_objects/navigationPage";
import { onformLayouts } from "../support/page_objects/formLayoutPage";
import { onDatePicker } from "../support/page_objects/datePickerPage";
import { onSmartTable } from "../support/page_objects/smartTablePage";
describe("Test With Page Objects", () => {
  beforeEach("open application", () => {
    cy.openHomePage();
  });
  it("Verify Navigation across the pages", () => {
    navigateTo.formLayoutsPage();
    navigateTo.datePickerPage();
    navigateTo.toastrPage();
    navigateTo.smartTablePage();
    navigateTo.toolTipPage();
  });
  it("Should submit inline and basic form and select tomorrow date in calendar", () => {
    navigateTo.formLayoutsPage();
    onformLayouts.submitInlineForm("Alejandro", "ale@test.io");
    onformLayouts.submitBasicForm("ale@test.io", "123456");
    navigateTo.datePickerPage();
    onDatePicker.selectTomorrowDate(1);
    onDatePicker.selectDatePickerWithRangeFromToday(1, 5);
  });
  it("Should Add/Update/Delete values from Smart Tables", () => {
    navigateTo.smartTablePage();
    onSmartTable.updateAge(59);
    onSmartTable.addNewSmartRow(
      110,
      "Alejandro",
      "Sagrera",
      "asagrera",
      "ale@test.io",
      38
    );
    onSmartTable.deleteRow(5);
  });
  it.skip("Timeouts", () => {
    navigateTo.toastrPage();
    cy.contains('Dialog').click();
    
    cy.contains('Open with delay 10 seconds').click()
    cy.get('nb-dialog-container nb-card-header', {timeout: 11000})
    .should('have.text', 'Friendly reminder')
    
  });
});
