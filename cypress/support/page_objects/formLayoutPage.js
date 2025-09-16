export class FormLayoutsPage {
  submitInlineForm(name, eMail) {
    cy.contains("nb-card", "Inline form")
      .find("form")
      .then((form) => {
        cy.wrap(form).find('[placeholder="Jane Doe"]').type(name);
        cy.wrap(form).find('[placeholder="Email"]').type(eMail);
        cy.wrap(form).find('[type="checkbox"]').check({ force: true });
        cy.wrap(form).submit();
      });
  }
  submitBasicForm(eMail, passw) {
    cy.contains("nb-card", "Basic form")
      .find("form")
      .then((form) => {
        cy.wrap(form).find('#exampleInputEmail1').type(eMail);
        cy.wrap(form).find('#exampleInputPassword1').type(passw);
        cy.wrap(form).find('[type="checkbox"]').check({ force: true });
        cy.wrap(form).submit();
      });
  }
}
export const onformLayouts = new FormLayoutsPage();
