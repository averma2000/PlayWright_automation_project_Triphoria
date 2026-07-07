# QA Assignment — Hotel Recommendation System

Playwright automation suite for the **"10 Better & Cheaper Hotels"** QA assignment (Part 2), with manual test design and bug analysis documented in Excel (Part 1a & 1b).

---

## Repository Contents

| Part | Deliverable | Location |
|------|-------------|----------|
| **Part 1a** | Test scenarios (20) + clarifying questions (8) | [`QA_Assignment_Part1a_1b.xlsx`](./QA_Assignment_Part1a_1b.xlsx) |
| **Part 1b** | Bug analysis (hotel recommendation list) | [`QA_Assignment_Part1a_1b.xlsx`](./QA_Assignment_Part1a_1b.xlsx) |
| **Part 2** | Playwright UI automation (5 tests) | [`tests/`](./tests/) |

> Open the Excel workbook for full Part 1a test design and Part 1b bug findings.

---

## Assignment Application URL (Reference)

**Official test app (assignment):**  
https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9

Also defined in:
- [`tests/helpers.ts`](./tests/helpers.ts) → `ARTIFACT_URL`
- [`playwright.config.js`](./playwright.config.js) → `artifactURL` (comment/reference only)

**Note:** Automated tests run against a **local mirror** at `http://localhost:3000` because Claude.ai uses Cloudflare bot protection that blocks Playwright. The local app in [`app/index.html`](./app/index.html) mirrors the same UI and flows.

---

## Prerequisites

- **Node.js** 18+ ([https://nodejs.org](https://nodejs.org))
- **npm** (included with Node.js)
- **Java 8+** (required for Allure report generation)

Verify installations:

```bash
node -v
npm -v
java -version
```

---

## Setup

```bash
# Clone the repository and enter the project folder
cd "Triphoria Pvt Ltd"

# Install dependencies
npm install

# Install Playwright browsers (first time only)
npx playwright install chromium
```

---

## Running Tests

### Run all 5 tests

```bash
npx playwright test
```

Or:

```bash
npm test
```

### Run a single test file

```bash
npx playwright test tests/delayed-button.spec.ts
npx playwright test tests/lazy-list.spec.ts
npx playwright test tests/dynamic-ids.spec.ts
npx playwright test tests/conditional-render.spec.ts
npx playwright test tests/modal-flow.spec.ts
```

### Run in headed mode (see browser)

```bash
npx playwright test --headed
```

---

## Allure Reports

Tests are configured to write Allure results automatically on every run.

| Command | Description |
|---------|-------------|
| `npm test` | Run tests → raw results saved to `allure-results/` |
| `npm run allure:report` | Generate HTML report → `allure-report/` |
| `npm run allure:open` | Open the HTML report in your browser |
| `npm run test:allure` | Run tests **and** generate the report in one step |

**Typical workflow:**

```bash
npm run test:allure
npm run allure:open
```

---

## Test Suite (Part 2)

| # | Test File | Scenario |
|---|-----------|----------|
| 1 | `tests/delayed-button.spec.ts` | Delayed button → wait for enabled → confirm → success message |
| 2 | `tests/lazy-list.spec.ts` | Load More Items × 3 → 15 items, active + pending statuses |
| 3 | `tests/dynamic-ids.spec.ts` | Regenerate IDs → select Beta (no `id` selectors) |
| 4 | `tests/conditional-render.spec.ts` | Admin / Standard login panels + logout |
| 5 | `tests/modal-flow.spec.ts` | Nested modal flow → result shows `confirmed` |

**Design notes:**
- No hardcoded `waitForTimeout` — uses Playwright auto-wait and `expect()` assertions
- Role-based locators (`getByRole`, `getByText`)
- Shared navigation via `openChallengeApp()` in [`tests/helpers.ts`](./tests/helpers.ts)

---

## Project Structure

```
├── QA_Assignment_Part1a_1b.xlsx   # Part 1a & 1b (test design + bugs)
├── app/
│   └── index.html                 # Local challenge app (mirrors artifact UI)
├── tests/
│   ├── helpers.ts                 # App navigation + ARTIFACT_URL reference
│   ├── delayed-button.spec.ts
│   ├── lazy-list.spec.ts
│   ├── dynamic-ids.spec.ts
│   ├── conditional-render.spec.ts
│   └── modal-flow.spec.ts
├── playwright.config.js           # Playwright + Allure configuration
├── package.json
├── tsconfig.json
└── README.md
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| `ERR_SSL_PROTOCOL_ERROR` at localhost | Use `http://localhost:3000`, not `https://` |
| `ERR_CONNECTION_REFUSED` | Ensure `app/index.html` exists; run `npm test` (starts server automatically) |
| Allure report fails to generate | Install Java 8+ and run `java -version` |
| Tests timeout on claude.ai URL | Use local app via `openChallengeApp()` — do not hardcode artifact URL in tests |

---

## Author

Triphoria Pvt Ltd — QA Assignment Submission
"# PlayWright_automation_project_Triphoria" 
