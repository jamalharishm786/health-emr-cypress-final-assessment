Cypress.Commands.add(
  'login',
  (url, username, password) => {

    cy.visit(url);

    cy.get('#username_id')
      .should('be.visible')
      .type(username);

    cy.get('#password')
      .should('be.visible')
      .type(password, { log: false });

    cy.get('#login')
      .click();

    cy.contains('Patient', {
      timeout: 30000
    }).should('exist');

  }
);

Cypress.Commands.add(
  'expandPatientMenu',
  () => {

    cy.contains('Patient')
      .should('be.visible')
      .click();

    cy.wait(2000);

    cy.contains('Register Patient')
      .should('exist');

    cy.contains('Search Patient')
      .should('exist');

  }
);

Cypress.Commands.add(
  'openRegisterPatient',
  () => {

    cy.expandPatientMenu();

    cy.contains('a', 'Register Patient')
      .click({ force: true });

  }
);

Cypress.Commands.add(
  'captureEvidence',
  (name) => {

    cy.screenshot(name);

  }
);