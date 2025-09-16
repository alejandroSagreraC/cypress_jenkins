export class UserRegistrationPage {
  fillUserRegistration(UserData) {
    let dates = UserData.birthday.split("/");
    cy.get("#id_gender1").click({ force: true });
    cy.get(".login-form").then((loginForm) => {
      cy.wrap(loginForm).find("#password").type(UserData.passsword);
      cy.wrap(loginForm).find('[data-qa="days"]').select(dates[0]);
      cy.wrap(loginForm).find('[data-qa="months"]').select(dates[1]);
      cy.wrap(loginForm).find('[data-qa="years"]').select(dates[2]);
      cy.wrap(loginForm)
        .find('[data-qa="first_name"]')
        .type(UserData.firstName);
      cy.wrap(loginForm).find('[data-qa="last_name"]').type(UserData.lastName);
      cy.wrap(loginForm).find('[data-qa="company"]').type(UserData.companyName);
      cy.wrap(loginForm).find('[data-qa="address"]').type(UserData.address);
      cy.wrap(loginForm).find('[data-qa="country"]').select(UserData.country);
      cy.wrap(loginForm).find('[data-qa="state"]').type(UserData.state);
      cy.wrap(loginForm).find('[data-qa="city"]').type(UserData.city);
      cy.wrap(loginForm).find('[data-qa="zipcode"]').type(UserData.zipCode);
      cy.wrap(loginForm)
        .find('[data-qa="mobile_number"]')
        .type(UserData.mobileNumber);
      cy.wrap(loginForm).find('[data-qa="create-account"]').click();
    });
    cy.get("h2 b").should("contain", "Account Created!");
    cy.get('[data-qa="continue-button"]').click();
    cy.get('[class="nav navbar-nav"]').then((navBar) => {
      cy.wrap(navBar).find('li').eq(9)
        .find('a')
        .should("contain", " Logged in as "+UserData.firstName);
        cy.wrap(navBar).find('li').eq(4)
        .find('a').click();
    });
    cy.get("h2 b").should("contain", "Account Deleted!");
    cy.get('[data-qa="continue-button"]').click();
  }
  newUserRegister(userName, mail) {
    cy.get('[data-qa="signup-name"]').type(userName);
    cy.get('[data-qa="signup-email"]').type(mail);
    cy.get('[data-qa="signup-button"]').click();
  }
}
export const onRegistration = new UserRegistrationPage();
