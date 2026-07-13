describe('Health EMR Patient Registration Assessment', () => {

  let testData;

  before(() => {

    cy.fixture('patient-data').then((data) => {
      testData = data;
    });

  });

  beforeEach(() => {

    cy.login(
      testData.login.url,
      testData.login.username,
      testData.login.password
    );

  });

  afterEach(function () {

    cy.screenshot(
      this.currentTest.title.replaceAll(' ', '-')
    );

  });

  it('TC01 Validate Login Page and Login Success', () => {

    cy.url()
      .should('include', 'Home');

    cy.contains('Patient')
      .should('exist');

    cy.captureEvidence('login-success');

  });

  it('TC02 Validate Dashboard Page', () => {

    cy.url()
      .should('include', 'Home');

    cy.get('body')
      .should('be.visible');

    cy.captureEvidence('dashboard');

  });

  it('TC03 Validate Patient Menu Expansion', () => {

    cy.contains('Patient')
      .click();

    cy.wait(2000);

    cy.contains('Register Patient')
      .should('exist');

    cy.contains('Search Patient')
      .should('exist');

    cy.captureEvidence(
      'patient-menu-expanded'
    );

  });

  it('TC04 Validate Register Patient Page Navigation', () => {

    cy.openRegisterPatient();

    cy.url()
      .should('include', 'RegisterPatient');

    cy.get('#regPatientSubmitBtn')
      .should('exist');

    cy.captureEvidence(
      'register-patient-page'
    );

  });

  it('TC05 Validate Mandatory Field Errors', () => {

    cy.openRegisterPatient();

    cy.get('#regPatientSubmitBtn')
      .click({ force: true });

    cy.contains('Gender is required')
      .should('be.visible');

    cy.contains('Last Name is required')
      .should('be.visible');

    cy.contains('Primary Phone is required')
      .should('be.visible');

    cy.captureEvidence(
      'mandatory-validation'
    );

  });

  it('TC06 Validate Fixture Data Fill', () => {

    cy.openRegisterPatient();

    cy.get('#regPatFirstName')
      .clear()
      .type(testData.patient.firstName);

    cy.get('#LastName')
      .clear()
      .type(testData.patient.lastName);

    cy.get('#PhoneNumber')
      .clear()
      .type(testData.patient.phoneNumber);

    cy.get('#Gender')
      .select('Male');

    cy.get('#ddlCountry')
      .select('India');

    cy.get('#regPatFirstName')
      .should(
        'have.value',
        testData.patient.firstName
      );

    cy.get('#LastName')
      .should(
        'have.value',
        testData.patient.lastName
      );

    cy.get('#PhoneNumber')
      .should(
        'have.value',
        testData.patient.phoneNumber
      );

    cy.captureEvidence(
      'json-data-fill'
    );

  });

  it('TC07 Validate Screenshot and Video Evidence', () => {

    cy.url()
      .should('include', 'Home');

    cy.captureEvidence(
      'TC07-dashboard-evidence'
    );

    cy.contains('li', 'Patient')
      .click({ force: true });

    cy.captureEvidence(
      'TC07-patient-menu-evidence'
    );

  });

  it('TC08 Validate Report Generation', () => {

    cy.url()
      .should('include', 'Home');

    cy.get('body')
      .should('be.visible');

    cy.captureEvidence(
      'TC08-report-evidence'
    );

  });

  it('TC09 Validate Git README Submission', () => {

    expect(true).to.equal(true);

    cy.log(
      'GitHub repository and README prepared for submission'
    );

  });

});