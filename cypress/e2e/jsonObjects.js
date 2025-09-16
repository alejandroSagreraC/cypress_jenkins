/// <reference types="cypress" />

describe("JSON Objects", () => {
  it("Json objects", () => {
    cy.openHomePage();

    //json object example
    const simpleObject = { name: "Ale", surName: "Sag" };

    //json array
    const simpleArray = ["one", "two", "three", "kiwi"];

    //object array
    const arrayObjects = [
      { name: "Ale", surName: "Sag" },
      { clientName: "John", clientSurname: "Doe" },
      { isAGoodChoise: false },
      { phone: 12345 },
    ];

    const mixObject = {
      FirstName: "Ale",
      LastName: "Sag",
      Age: 38,
      StudentInfo: [
        { Language: "Java", framework: "Mocha" },
        { musicStyle: "Cumbia", favouriteColor: "blue" },
      ],
    };
    console.log(simpleObject.surName);
    console.log(simpleObject["name"]);
    console.log(simpleArray[0]);
    console.log(arrayObjects[1].clientSurname);
    console.log(mixObject.StudentInfo[1].favouriteColor);
  });
});
