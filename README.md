# Automation Tool:
- Playwright
- TypeScript

# Framework structure:
- Page Object Model

# Workflow
Developer opens PR → build + unit tests → deploy to a preview/QA URL
QA Executes → E2E tests → merge → deploy to staging → smoke tests → production

├── pages/
│   ├── basePg.ts
│   ├── homePg.ts
│   ├── contactPg.ts
│   └── cartPg.ts
│   └── shopPg.ts
├── components/
│   ├── NavBar.ts
|
├── Fixtures/
│   ├── Fixture.ts
|
├── tests/
│   ├── testcases.spec.ts
│
├── utils/
│   ├── money.ts
|
├── test-data/
│   ├── testData.ts
│
├── playwright.yml
├── playwright.config.ts
├── package.json
└── README.md


# To run test
npx playwright test
