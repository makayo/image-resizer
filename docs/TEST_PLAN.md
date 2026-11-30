# Test Plan — Image Resizer

AD361 Application Testing | Final Project

- **Team:** makayo and livanho
- **Baseline Commit:** `035ec72`
- **GitHub Issue:** #1

## 1. Test Objectives

- Verify existing application functionality.
- Identify, document, correct, and retest defects.
- Apply static, black-box, and white-box testing techniques.
- Evaluate overall application quality.

## 2. Scope

The application description, technologies, and setup instructions are documented in the project [README](../README.md).

### In Scope

- Image upload and validation.
- Image resizing and aspect ratio preservation.
- Dimension and quality controls.
- File size calculations.
- Preview and download.
- Invalid inputs and boundary conditions.

### Out of Scope

- New application features.
- Extensive performance and security testing.
- Unrelated dependency upgrades.

## 3. Test Environment and Tools

| Component          | Tool                                       |
| ------------------ | ------------------------------------------ |
| Operating System   | Windows                                    |
| Browser            | Edge or Chrome                             |
| IDE                | VS Code                                    |
| Runtime            | Node.js and npm                            |
| Static Analysis    | ESLint                                     |
| Build Verification | Vite                                       |
| Automated Testing  | Vitest and React Testing Library (planned) |
| Coverage           | Vitest V8 Coverage (planned)               |
| Version Control    | Git and GitHub                             |
| AI Assistance      | ChatGPT                                    |

## 4. Test Approach

| Testing Activity    | Approach                                                                     |
| ------------------- | ---------------------------------------------------------------------------- |
| Static Testing      | Manual source-code review and automated ESLint analysis                      |
| Black-Box Testing   | Equivalence partitioning and boundary value analysis; minimum six test cases |
| White-Box Testing   | Statement and branch testing; minimum four automated test cases              |
| Loop Testing        | Not applicable to the reviewed application logic                             |
| Defect Management   | Document at least two confirmed defects, corrections, and retest results     |
| Regression Testing  | Verify affected functionality after corrections                              |
| AI-Assisted Testing | Complete three focused testing activities and evaluate the responses         |

Detailed test cases, execution results, and defect evidence will be maintained in their respective testing reports.

## 5. Risks

| Risk                         | Mitigation                                   |
| ---------------------------- | -------------------------------------------- |
| Invalid or corrupted images  | Negative input testing                       |
| Extreme image dimensions     | Boundary and edge-case testing               |
| Canvas API limitations       | Appropriate mocks and browser verification   |
| Regression after corrections | Confirmation and regression testing          |
| Partner availability         | Coordinate through Slack and GitHub          |
| Dependency vulnerabilities   | Document findings and assess their relevance |

## 6. Entry and Exit Criteria

### Entry Criteria

- Existing source code is available.
- Dependencies are installed.
- Application can be executed.
- Testing scope and responsibilities are established.

### Exit Criteria

- Static, black-box, and white-box testing completed.
- Minimum test case requirements satisfied.
- Code coverage report generated.
- At least two defects documented.
- Corrections retested and unresolved findings documented.
- Three AI-assisted testing activities documented.
- Both partners contribute commits and pull requests.
- Presentation and demonstration requirements satisfied.

## 7. Test Deliverables

| Deliverable                  | Location                        |
| ---------------------------- | ------------------------------- |
| Static Testing Report        | `docs/STATIC_TEST_REPORT.md`    |
| Black-Box Testing Report     | `docs/BLACK_BOX_TEST_REPORT.md` |
| White-Box Testing Report     | `docs/WHITE_BOX_TEST_REPORT.md` |
| Automated Tests              | `tests/`                        |
| Code Coverage Report         | `coverage/`                     |
| Defect Reports               | `docs/defects/`                 |
| AI Prompt Log                | `docs/AI_PROMPT_LOG.md`         |
| Presentation                 | `presentation/`                 |
| Partner Contribution Summary | `docs/PARTNER_CONTRIBUTIONS.md` |

## Approval

- **Author:** makayo
- **Reviewer:** livanho
- **Status:** Pending partner review.

Individual work assignments are tracked through GitHub Issues.
