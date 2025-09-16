/// <reference types="cypress" />

import { navigateTo } from "../support/page_objects/navigationPage";
import { onRegistration } from "../support/page_objects/userRegistrationPage";
import { UserData } from "../support/entities/userData";

const { expect } = require("chai");

describe("First test suite", () => {
  beforeEach(() => {
    cy.openHomePage();
  });

  it("Register a new User", () => {
    const newUser = new UserData(
      "alejandro87",
      "20/March/1987",
      "Alejandro",
      "Sagrera",
      "Personal",
      "new address",
      "Canada",
      "State",
      "Montreal",
      "1111",
      "+5988877444"
    );
    navigateTo.signupLogin();
    onRegistration.newUserRegister("Alejandro", "alejandro@test29.io");
    onRegistration.fillUserRegistration(newUser);
  });
});
