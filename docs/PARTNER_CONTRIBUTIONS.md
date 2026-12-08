# Partner Contribution Summary

AD361 Application Testing | Final Project

- **Application:** Image Resizer
- **Partners:** @makayo (Mark) and @livanho (Livan)
- **Related Issue:** #10

Both partners contributed to the repository, testing, documentation, presentation and demonstration. Each partner reviewed and merged the other partner's pull requests.

## 1. Summary by Requirement

| Requirement | @makayo | @livanho |
| --- | --- | --- |
| Test plan | Wrote test plan (#1, PR #4) | Reviewed and merged PR #4 |
| Static testing | Manual review + ESLint, DEF-001 found and corrected (#2, PR #3) | Reviewed, verified lint locally, merged PR #3 |
| Black-box testing | BB-01 – BB-03 equivalence partitioning (PR #14) | BB-04 – BB-06 boundary value analysis, created shared report (PR #11) |
| White-box testing | Vitest/RTL/coverage setup, WB-01 – WB-02 (#5, PR #6) | WB-03 – WB-04 branch tests, final coverage, ESLint coverage ignore (PR #13); WB-05 (PR #16) |
| Defect management | DEF-001 (found + fixed), DEF-003 (found) | DEF-002 (found + fixed, PR #12), DEF-003 (root cause + fix, PR #16) |
| AI-assisted testing | AI-01, AI-02, AI-04; created shared AI log (PR #15) | AI-03: DEF-003 root cause analysis with verbatim transcript (PR #16) |
| Project tracking | Issues #1, #2, #5; README documentation navigation (PR #7) | Issues #8, #9, #10; partner summary and final README links |
| Presentation and demo | Slides and demo for assigned sections (see section 4) | Slide outline; slides and demo for assigned sections (see section 4) |

## 2. Pull Requests

| PR | Title | Author | Reviewed / merged by |
| --- | --- | --- | --- |
| #3 | Static testing and DEF-001 correction | @makayo | @livanho |
| #4 | Test plan | @makayo | @livanho |
| #6 | White-box tests and preliminary coverage | @makayo | @livanho |
| #7 | Documentation navigation | @makayo | @livanho |
| #11 | Black-box BB-04 – BB-06 | @livanho | @makayo |
| #12 | DEF-002 correction | @livanho | @makayo |
| #13 | WB-03 – WB-04 and final coverage | @livanho | @makayo |
| #14 | Black-box BB-01 – BB-03 | @makayo | @livanho |
| #15 | AI-assisted testing (AI-01, AI-02, AI-04) | @makayo | @livanho |
| #16 | DEF-003 correction and AI-03 | @livanho | @makayo |

## 3. Defects

| ID | Title | Found by | Corrected by | Status |
| --- | --- | --- | --- | --- |
| DEF-001 | JSX parsing error in unused duplicate component | @makayo | @makayo | Corrected and retested |
| DEF-002 | Previous preview not cleared after new upload | @livanho | @livanho | Corrected and retested |
| DEF-003 | Invalid images cause unresolved Resizing state | @makayo | @livanho | Corrected and retested |

## 4. Presentation Responsibilities

Proposed split based on each partner's testing work. Both partners speak and take part in the live demo.

| Section | Presenter |
| --- | --- |
| Application overview and test plan | @makayo |
| Static testing and DEF-001 | @makayo |
| Black-box testing (EP and BVA) | @makayo (EP), @livanho (BVA) |
| White-box testing and coverage | @makayo (setup, WB-01/02), @livanho (WB-03 – WB-05) |
| DEF-002 and DEF-003 corrections | @livanho |
| AI-assisted testing | @makayo (AI-01, 02, 04), @livanho (AI-03) |
| Live demo: app, test run, defect + fix | Both |
| Final quality assessment | Both |
