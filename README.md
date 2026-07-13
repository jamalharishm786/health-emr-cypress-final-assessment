# Health EMR Cypress Final Assessment

## Application

https://healthapp.yaksha.com/

## Credentials

Username: admin

Password: pass123

---

## Framework Features

- Cypress E2E Automation
- Fixtures
- Custom Commands
- Hooks
- Assertions
- Screenshot Evidence
- Health EMR Patient Registration Flow

---

## Folder Structure

health-emr-cypress-final-assessment

cypress/
├── e2e/
│ └── health-emr-registration.cy.js
├── fixtures/
│ └── patient-data.json
├── support/
│ ├── commands.js
│ └── e2e.js

---

## Installation

```bash
npm install
```

## Open Cypress

```bash
npx cypress open
```

## Run Test

```bash
npx cypress run --spec "cypress/e2e/health-emr-registration.cy.js"
```

## Test Coverage

- TC01 Login Validation
- TC02 Dashboard Validation
- TC03 Patient Menu Validation
- TC04 Register Patient Navigation
- TC05 Mandatory Field Validation
- TC06 Fixture Data Validation
- TC07 Screenshot Evidence Validation
- TC08 Report Validation
- TC09 Git & README Validation

## Evidence

Screenshots are generated under:

```text
cypress/screenshots
```

Videos are generated under:

```text
cypress/videos
```

## Author

Jamal Harish M