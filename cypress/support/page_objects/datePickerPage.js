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
      if (!dateAttr.includes(futureMonth) || !dateAttr.includes(futureYear)) {
        cy.get('[ng-reflect-icon="chevron-right-outline"]').click();
        selectDayFromCurrent(day);
      } else {
        cy.get(".day-cell").not(".bounding-month").contains(futureDay).click();
      }
    });
  return dateAssert;
}

export class DatePickerPage {
  selectTomorrowDate(dayFromToday) {
    cy.contains("nb-card", "Common Datepicker")
      .find('[placeholder="Form Picker"]')
      .then((input) => {
        cy.wrap(input).click();
        const dateAssert = selectDayFromCurrent(dayFromToday);
        cy.wrap(input).invoke("prop", "value").should("contain", dateAssert);
        cy.wrap(input).should("have.value", dateAssert);
      });
  }
  selectDatePickerWithRangeFromToday(dateFrom, dateTo) {
    cy.contains("nb-card", "Datepicker With Range")
      .find('[placeholder="Range Picker"]')
      .then((input) => {
        cy.wrap(input).click();
        const dateFromAssert = selectDayFromCurrent(dateFrom);
        const dateToAssert = selectDayFromCurrent(dateTo);
        let finalDate = dateFromAssert+' - '+dateToAssert;
        cy.wrap(input).invoke("prop", "value").should("contain", finalDate);
        cy.wrap(input).should("have.value", finalDate);
      });
  }
}
export const onDatePicker = new DatePickerPage();
