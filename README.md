# Playwright Practice

[![Playwright Tests](https://github.com/Yorkie0/playwright-practice/actions/workflows/playwright.yml/badge.svg)](https://github.com/Yorkie0/playwright-practice/actions/workflows/playwright.yml)

End-to-end test practice using [Playwright](https://playwright.dev) and TypeScript, written against [The Internet](https://the-internet.herokuapp.com), a public site built for practising test automation, and [RaceControl](https://racecontrol.gg). The checkbox tests are all hand written, only using Claude as a Study Buddy to help come up with appropriate Test Case Names and to figure out where to look in the playwright docs for writing certain tests.  I learnt how to use the getByRole and toBeChecked functions in playwright to check checkbox behavior. For the RaceControl tests I typed them up with Claude walking me through, including example code where I got stuck. Claude was also used to create this repo and to format the readme.md page.

## Tests

| Spec | ID | Scenario |
| --- | --- | --- |
| `checkboxes.spec.ts` | CB-001 | Default state on load: box 1 unticked, box 2 ticked |
| | CB-002 | Ticking box 1 leaves box 2 ticked |
| | CB-003 | Unticking box 2 |
| | CB-004 | Ticking then unticking box 1 |
| | CB-005 | Both checkboxes ticked |
| | CB-006 | Both checkboxes unticked |
| | CB-007 | Ticked state does not persist when the page is loaded again |

All the RaceControl tests run signed out.

| Spec | ID | Scenario |
| --- | --- | --- |
| `racecontrol.gg.spec.ts` | RC-001 | Home page tagline uses the Heebo font |
| | RC-002 | Schedule page shows a "Not logged in" prompt |
| | RC-003 | "Find a Race" opens the schedule |
| | RC-004 | "Reject all" closes the cookie banner |
| | RC-005 | "Accept all" closes the cookie banner |
| | RC-006 | Footer "Privacy Policy" link opens the privacy policy |
| | RC-007 | Footer "Terms" link opens the terms and conditions |
| | RC-008 | Header "News" link opens the news page |
| | RC-009 | Footer "News" link opens the news page |
| | RC-010 | Footer "Tutorials & Guides" link opens the user guides (**fails, expected page not yet confirmed**) |
| | RC-011 | News page still loads after a refresh (**fails, known bug**) |
| | RC-012 | News page loads when opened from its address (**fails, known bug**) |

Tests run across Chromium, Firefox and WebKit. Locators use Playwright's role-based queries (`getByRole('checkbox')`) with web-first assertions (`toBeChecked`), so they auto-wait and don't rely on CSS selectors.

### Cross-browser note: `reload()` vs `goto()`

CB-007 checks that a ticked box doesn't stay ticked when the page is loaded again. It originally used `page.reload()`, which passed in Chromium but failed in Firefox, because Firefox can restore form state on reload. Navigating to the URL again with `page.goto()` gives a fresh page, so the test now passes in all browsers.

## What I learnt from the RaceControl tests

- **Find things the way a user sees them.** `getByRole` and `getByText` are better than CSS classes, which are styling and can change without the page changing.
- **Strict mode violations.** There is a "News" link in both the header and the footer, so `getByRole('link', { name: 'News' })` matched two elements. I scoped the header one to the `Main navigation` menu and used `.nth(1)` for the footer one. `.nth(1)` relies on the order of the page, so it is the more fragile of the two.
- **URL patterns are case-sensitive.** `toHaveURL(/Schedule/)` failed against `/schedule`.
- **Check before and after.** The cookie tests check the banner is visible before clicking, so that "hidden" afterwards means something.
- **Finding is not doing.** VS Code warning that `await` has no effect meant I had left off `.click()`.
- **Timeouts under load.** With lots of browsers loading the live site at once, some runs timed out in `page.goto` before reaching any checks. Running fewer at once helps (`--workers=3`), as does `waitUntil: 'domcontentloaded'`, which stops `goto` waiting for every image to load.
- **Screen width matters.** The site swaps the header menu for a bottom bar below 1280px. At Playwright's default width of 1280px, WebKit (run locally on Windows) showed the bottom bar, so both "News" tests failed there. I fixed it by giving those two tests a wider window with `test.describe` and `test.use`.

### Why the build is red

The News page returns **403 Forbidden** when it is refreshed or opened from its address, although clicking to it inside the site works. The two News tests marked "known bug" expect status 200, so they fail in Chromium, Firefox and WebKit until this is fixed.

My other News tests only checked the URL after a click, so they passed despite the bug.

The "Tutorials & Guides" test also fails: the link opens the News page. The test expects the User Guides page on the support site, which is my assumption and still needs confirming, so I am not calling it a bug yet.

In a local run on 26 December 2026 the result was 48 passed and 9 failed: these three tests in each of the three browsers.

**Still to improve:** the cookie tests only prove the banner closes, not which cookies get set.

## Getting started

Requires [Node.js](https://nodejs.org) LTS.

```bash
git clone https://github.com/Yorkie0/playwright-practice.git
cd playwright-practice
npm install
npx playwright install
```

## Running the tests

| Command | What it does |
| --- | --- |
| `npm test` | Run all tests headless |
| `npm run test:headed` | Run with visible browsers |
| `npm run test:ui` | Open Playwright's interactive UI mode |
| `npm run report` | Open the last HTML report |

Run a single test by title:

```bash
npx playwright test -g "CB-001"
```

Run one file in Chromium only:

```bash
npx playwright test racecontrol.gg.spec.ts --project=chromium
```

## Project structure

```
.
├── .github/workflows/playwright.yml   # CI: runs tests on push and PRs
├── tests/                             # Spec files
│   ├── checkboxes.spec.ts
│   └── racecontrol.gg.spec.ts
├── playwright.config.ts               # Playwright configuration
└── package.json
```

## CI

GitHub Actions runs the full suite on every push and pull request to `main`/`master`, and uploads the HTML report as a build artifact (kept for 30 days).

## Tech

- [Playwright Test](https://playwright.dev/docs/intro)
- TypeScript
- GitHub Actions
