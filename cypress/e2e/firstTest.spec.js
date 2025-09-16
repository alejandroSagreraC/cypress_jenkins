/// <reference types="cypress" />

const { expect } = require("chai");

describe("First test suite", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("first test Locator", () => {
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();

    //selecting by tag name
    cy.get("input");

    //selecting by id
    cy.get("#inputEmail1");

    //selecting by class value
    cy.get(".input-full-width");

    //selecting by Attribute name
    cy.get("[fullwidth]");

    //selecting by Attribute and value
    cy.get('[placeholder="Email"]');

    //selecting by Entire class value
    cy.get('[class="input-full-width size-medium shape-rectangle"]');

    //selecting by 2 attributes
    cy.get('[placeholder="Email"][fullwidth]');

    //selecting by tag attributes id and class
    cy.get(
      'input[placeholder="Email"][fullwidth]#inputEmail1.input-full-width'
    );

    //selecting by cypress test id
    cy.get('[data-cy="imputEmail1"]');
  });

  it("Second Test", () => {
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();
    //Theory
    //get() -find elements on the page by locator globally
    //find() -find child elements by locator
    //contains() -find elements by HTML text and by text and locator
    cy.contains("Sign in");
    cy.contains('[status="warning"]', "Sign in");
    cy.contains("nb-card", "Horizontal form").find("button");
    cy.contains("nb-card", "Horizontal form").contains("Sign in");
    cy.contains("nb-card", "Horizontal form").get("button");

    //cypress chain and DOM
    cy.get("#inputEmail3")
      .parents("form")
      .find("button")
      .should("contain", "Sign in")
      .parents("form")
      .find("nb-checkbox")
      .click(); //no more chain after an action is triggered
  });

  it("Save the subject of the Command", () => {
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();
    cy.contains("nb-card", "Using the Grid")
      .find('[for="inputEmail1"]')
      .should("contain", "Email");
    cy.contains("nb-card", "Using the Grid")
      .find('[for="inputPassword2"]')
      .should("contain", "Password");

    // CANT DO THNG LKE THS
    /* const usingTheGrid =cy.contains("nb-card", "Using the Grid");
    usingTheGrid.find('[for="inputEmail1"]').should('contain','Email');
    usingTheGrid.find('[for="inputPassword2"]').should('contain','Password'); //not found*/

    //1 - Cypress Alias
    cy.contains("nb-card", "Using the Grid").as("usingTheGrid"); //alias is a global variable
    cy.get("@usingTheGrid")
      .find('[for="inputEmail1"]')
      .should("contain", "Email");
    cy.get("@usingTheGrid")
      .find('[for="inputPassword2"]')
      .should("contain", "Password");

    //2 - Cypress then() method
    cy.contains("nb-card", "Using the Grid").then((usingTheGrid) => {
      //the variable can only be use inside then() context not globally, wrap only inside
      cy.wrap(usingTheGrid)
        .find('[for="inputEmail1"]')
        .should("contain", "Email");
      cy.wrap(usingTheGrid)
        .find('[for="inputPassword2"]')
        .should("contain", "Password");
    });
  });
  it("Extract text values", () => {
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();

    //1
    cy.get('[for="exampleInputEmail1"]').should("contain", "Email address");
    //2
    cy.get('[for="exampleInputEmail1"]').then((label) => {
      const labelText = label.text();
      expect(labelText).to.equal("Email address");
      cy.wrap(labelText).should("contain", "Email address");
    });
    //3 invoke text
    cy.get('[for="exampleInputEmail1"]')
      .invoke("text")
      .then((text) => {
        expect(text).to.equal("Email address");
      });
    cy.get('[for="exampleInputEmail1"]')
      .invoke("text")
      .as("labelText")
      .should("contain", "Email address");
    //4 invoke attribute
    cy.get('[for="exampleInputEmail1"]')
      .invoke("attr", "class")
      .then((classValue) => {
        expect(classValue).to.equal("label");
        //5 invoke property
        cy.get("#exampleInputEmail1").type("newtest@test.com");
        cy.get("#exampleInputEmail1")
          .invoke("prop", "value")
          .should("contain", "newtest@test.com")
          .then((propertyValue) => {
            expect(propertyValue).to.equal("newtest@test.com");
          });
      });
  });

  it("Radio button", () => {
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();
    cy.contains("nb-card", "Using the Grid")
      .find('[type="radio"]')
      .then((radioTest) => {
        cy.wrap(radioTest).eq(0).check({ force: true }).should("be.checked"); //use force for hidden controls (not recommended but works)
        cy.wrap(radioTest).eq(1).check({ force: true }).should("be.checked");
        cy.wrap(radioTest).eq(0).should("not.be.checked");
        cy.wrap(radioTest).eq(2).should("be.disabled");
      });
  });

  it("Checkboxes button", () => {
    cy.contains("Modal & Overlays").click();
    cy.contains("Toastr").click();
    cy.contains("nb-card", " Toaster configuration ")
      .find('[type="checkbox"]')
      .then((checkBTest) => {
        cy.wrap(checkBTest).uncheck({ force: true }).should("not.be.checked");
        cy.wrap(checkBTest).eq(0).click({ force: true }).should("be.checked"); //using click()
      });
  });
  it.only("lists and dropdowns", () => {
    cy.contains("Modal & Overlays").click();
    cy.contains("Toastr").click();

    cy.get('div .form-group')
      .find("select")
      .select("info")
      .should("have.value", "info");

    cy.contains("div", "Position:").find("nb-select").click();
    cy.get(".option-list").contains("bottom-right").click();
    cy.contains("div", "Position:")
      .find("nb-select")
      .should("have.text", "bottom-right");

    cy.contains("div", "Position:")
      .find("nb-select")
      .then((dropdown) => {
        cy.wrap(dropdown).click();
        cy.get(".option-list nb-option").each((option, index, list) => {
          cy.wrap(option).click();
          if (index < list.length - 1) cy.wrap(dropdown).click();
        });
      });
  });
  it("DatePicker handle", () => {
    cy.contains("Forms").click();
    cy.contains("Datepicker").click();

    let date = new Date();
    date.setDate(date.getDate() + 15);
    let futureDay = date.getDate();
    let dateAssert = "Aug " + futureDay + ", 2025";

    cy.contains("nb-card", "Common Datepicker")
      .find('[placeholder="Form Picker"]')
      .then((input) => {
        cy.wrap(input).click();
        cy.get(".day-cell").not(".bounding-month").contains(futureDay).click();
        cy.wrap(input).invoke("prop", "value").should("contain", dateAssert);
        cy.wrap(input).should("have.value", dateAssert);
      });
  });

  it("DatePicker handling months and years", () => {
    function selectDayFromCurrent(day) {
      //date handler
      let date = new Date();
      console.log("Actual " + date.getDate());
      date.setDate(date.getDate() + day);
      let futureDay = date.getDate();
      console.log("Future date" + futureDay);
      let futureMonth = date.toLocaleDateString("en-US", { month: "short" });
      let futureYear = date.getFullYear();
      let dateAssert = `${futureMonth} ${futureDay}, ${futureYear}`; //extrapolation js
      cy.get("nb-calendar-navigation")
        .invoke("attr", "ng-reflect-date")
        .then((dateAttr) => {
          if (
            !dateAttr.includes(futureMonth) ||
            !dateAttr.includes(futureYear)
          ) {
            cy.get('[ng-reflect-icon="chevron-right-outline"]').click();
            selectDayFromCurrent(day);
          } else {
            cy.get(".day-cell")
              .not(".bounding-month")
              .contains(futureDay)
              .click();
          }
        });
      return dateAssert;
    }
    cy.contains("Forms").click();
    cy.contains("Datepicker").click();

    cy.contains("nb-card", "Common Datepicker")
      .find('[placeholder="Form Picker"]')
      .then((input) => {
        cy.wrap(input).click();
        const dateAssert = selectDayFromCurrent(100);
        cy.wrap(input).invoke("prop", "value").should("contain", dateAssert);
        cy.wrap(input).should("have.value", dateAssert);
      });
  });

  it("DropDown list handle", () => {
    //1
    // cy.get('nav').find('nb-select').click();
    cy.get("nav nb-select").click();
    cy.get(".options-list").contains("Dark").click();
    cy.get("nav nb-select").should("contain", "Dark");

    //2
    cy.get("nav nb-select").then((dropDown) => {
      cy.wrap(dropDown).click();
      cy.get(".options-list")
        .find("nb-option")
        .each((listItem, index) => {
          const itemText = listItem.text().trim();
          cy.wrap(listItem).click();
          cy.wrap(dropDown).should("contain", itemText);
          if (index < 3) {
            cy.wrap(dropDown).click();
          }
        });
    });
  });
  it("Work with Web Tables Part 1", () => {
    cy.contains("Tables & Data").click();
    cy.contains("Smart Table").click();
    //1 - Get the table row by text
    cy.get("tbody")
      .contains("tr", "Larry")
      .then((rowItem) => {
        cy.wrap(rowItem).find(".nb-edit").click();
        cy.wrap(rowItem).find('[placeholder="Age"]').clear().type("58");
        cy.wrap(rowItem).find(".nb-checkmark").click();
        cy.wrap(rowItem).find("td").eq(6).should("contain", "58");
      });

    //2 Get row by index
    cy.get("a .nb-plus").click();
    cy.get("thead")
      .find("tr")
      .eq(2)
      .then((rowItem) => {
        cy.wrap(rowItem).find('[ng-reflect-name="id"]').type("66");
        cy.wrap(rowItem)
          .find('[ng-reflect-name="firstName"]')
          .type("Alejandro");
        cy.wrap(rowItem).find('[ng-reflect-name="lastName"]').type("Sagrera");
        cy.wrap(rowItem).find('[ng-reflect-name="username"]').type("asagrera");
        cy.wrap(rowItem)
          .find('[ng-reflect-name="email"]')
          .type("asagrera@test.io");
        cy.wrap(rowItem).find('[ng-reflect-name="age"]').type("38");
        cy.wrap(rowItem).find(".nb-checkmark").click();
      });
    cy.get("tbody tr")
      .first()
      .find("td")
      .then((rowItem) => {
        cy.wrap(rowItem).eq(1).should("contain", "66");
        cy.wrap(rowItem).eq(2).should("contain", "Alejandro");
        cy.wrap(rowItem).eq(3).should("contain", "Sagrera");
        cy.wrap(rowItem).eq(4).should("contain", "asagrera");
        cy.wrap(rowItem).eq(5).should("contain", "asagrera@test.io");
        cy.wrap(rowItem).eq(6).should("contain", "38");
      });
  });

  it("Work with Web Tables Part 2", () => {
    cy.contains("Tables & Data").click();
    cy.contains("Smart Table").click();
    //Filtering by Age
    const age = ["20", "30", "40", "200"];
    cy.wrap(age).each((age) => {
      cy.get('thead [placeholder="Age"]').clear().type(age);
      cy.wait(500);
      cy.get("tbody tr").each((rowItem) => {
        if (age < 99) {
          cy.wrap(rowItem).find("td").eq(6).should("contain", age);
        } else {
          cy.wrap(rowItem).should("contain", "No data found");
        }
      });
    });

    //2 Get row by index
    cy.get("a .nb-plus").click();
    cy.get("thead")
      .find("tr")
      .eq(1)
      .then((rowItem) => {
        cy.wrap(rowItem).find('[ng-reflect-name="id"]').type("66");
        cy.wrap(rowItem)
          .find('[ng-reflect-name="firstName"]')
          .type("Alejandro");
        cy.wrap(rowItem).find('[ng-reflect-name="lastName"]').type("Sagrera");
        cy.wrap(rowItem).find('[ng-reflect-name="username"]').type("asagrera");
        cy.wrap(rowItem)
          .find('[ng-reflect-name="email"]')
          .type("asagrera@test.io");
        cy.wrap(rowItem).find('[ng-reflect-name="age"]').type("38");
        cy.wrap(rowItem).find(".nb-checkmark").click();
      });
    cy.get("tbody tr")
      .first()
      .find("td")
      .then((rowItem) => {
        cy.wrap(rowItem).eq(1).should("contain", "66");
        cy.wrap(rowItem).eq(2).should("contain", "Alejandro");
        cy.wrap(rowItem).eq(3).should("contain", "Sagrera");
        cy.wrap(rowItem).eq(4).should("contain", "asagrera");
        cy.wrap(rowItem).eq(5).should("contain", "asagrera@test.io");
        cy.wrap(rowItem).eq(6).should("contain", "38");
      });
  });
  it("Work with PopUps and ToolTips", () => {
    cy.contains("Modal & Overlays").click();
    cy.contains("Tooltip").click();
    //Tooltip text validation
    cy.contains("nb-card", "Colored Tooltips").contains("Default").click();
    cy.get("nb-tooltip").should("contain", "This is a tooltip");

    //PopUps dialog box
    cy.contains("Dialog").click();
    cy.contains("nb-card", "Open Dialog")
      .contains("Open Dialog with component")
      .click();
    cy.get("ngx-showcase-dialog").find("nb-card-footer button").click();
  });
  it("Work with Browser PopUps", () => {
    cy.contains("Tables & Data").click();
    cy.contains("Smart Table").click();
    /*cy.get("tbody tr").first().find(".nb-trash").click();
    //1
    cy.on("window:confirm", (confirm) => {
      expect(confirm).to.equal("Are you sure you want to delete?");
    });*/

    //2 Using Stub to validate
    cy.window().then((win) => {
      cy.stub(win, "confirm").as("confirmStub");
    });
    cy.get("tbody tr").first().find(".nb-trash").click();
    cy.get("@confirmStub").should("have.been.calledOnce"); // Check if it was called exactly once
    // Or, to check if it was called with specific arguments:
    cy.get("@confirmStub").should(
      "have.been.calledWith",
      "Are you sure you want to delete?"
    ); // Replace with the expected message

    //3 Cancel dialog box
    /*cy.get("tbody tr").first().find(".nb-trash").click();
    cy.on('window:confirm',()=>false);*/
  });
  it("Input fields", () => {
    cy.contains("Forms").click();
    cy.contains("Form Layouts").click();

    const name = "Alejandro";
    cy.get("#inputEmail1")
      .type("ale@test.io", { delay: 200 })
      .clear()
      .type("ale@test.com")
      .clear();
    cy.contains("nb-card", "Using the Grid")
      .contains("Email")
      .type(`${name}@test.com`);
    cy.get("#inputEmail1")
      .should("have.value", `${name}@test.com`)
      .clear()
      .type("newemail@test.io")
      .press(Cypress.Keyboard.Keys.TAB);
  });
  it("Press Enter Key", () => {
    cy.contains("Auth").click();
    cy.contains("Login").click();
    cy.get("#input-email").type("newemail@test.io");
    cy.get("#input-password").type("password1{enter}");
  });
  it("Valitate Title", () => {
    cy.title().should("contain", "ngx-admin Demo Application");
  });
});
