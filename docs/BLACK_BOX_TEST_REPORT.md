# Black-Box Testing Report

AD361 Application Testing | Final Project

- **Application:** Image Resizer
- **GitHub Issue:** #8
- **Branch:** `test/black-box-testing`
- **Test Date:** December 5, 2026
- **Status:** In progress. BB-04 – BB-06 complete, BB-01 – BB-03 pending

## 1. Test Scope

Black-box testing verifies the resize behavior through the user interface, without reference to the source code. Results are verified on the **downloaded file**, not just the preview.

## 2. Test Environment

| Component | Value |
| --- | --- |
| OS | Windows 11 with WSL2 (Ubuntu) |
| Runtime | Node.js 24, `npm run dev` (Vite) |
| Browser | Microsoft Edge Version 158.0.4370.6 |
| Verification tool | ImageMagick `identify` |
| Test images | [source-2000x1000.jpg](evidence/black-box/source-2000x1000.jpg), [source-1000x500.jpg](evidence/black-box/source-1000x500.jpg) |

## 3. Requirements Under Test

| Control | Minimum | Maximum | Default | Step |
| --- | --- | --- | --- | --- |
| Max dimension slider | 100 px | 1000 px | 500 px | 50 px |
| Quality slider | 10% | 100% | 80% | 5% |

- **REQ-1:** The longest side of the output image must not exceed the selected max dimension.
- **REQ-2:** The aspect ratio must be preserved.
- **REQ-3:** Images that already fit within the max dimension must keep their original size.

## 4. Equivalence Partitioning (BB-01 – BB-03)

_To be completed by @makayo._

## 5. Boundary Value Analysis (BB-04 – BB-06)

### Test Design

| Boundary | Values tested | Rationale |
| --- | --- | --- |
| Slider minimum | 100 px | Lowest allowed output size |
| Slider maximum | 1000 px | Highest allowed output size |
| Image size = slider value | 1000×500 image at 1000 px | Edge between "resize" and "no resize" |

### Test Cases

Preconditions for all tests: app running at `http://localhost:5173`, page refreshed before each test, quality left at the default 80%.

| ID | Technique | Requirement | Input and actions | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- | --- | --- |
| BB-04 | BVA (minimum) | REQ-1, REQ-2 | Upload `source-2000x1000.jpg`, set max dimension to **100 px**, click Resize, click Download | 100×50 px | 100×50 px (1,438 B) | ✅ Pass |
| BB-05 | BVA (maximum) | REQ-1, REQ-2 | Upload `source-2000x1000.jpg`, set max dimension to **1000 px**, click Resize, click Download | 1000×500 px | 1000×500 px (17,195 B) | ✅ Pass |
| BB-06 | BVA (on boundary) | REQ-3 | Upload `source-1000x500.jpg`, set max dimension to **1000 px**, click Resize, click Download | 1000×500 px (unchanged) | 1000×500 px (14,218 B) | ✅ Pass |

### Evidence

Downloaded files verified with `identify`:

![identify results](evidence/black-box/bb-identify-results.png)

## 6. Defects Found

| ID | Title | Found during | Report |
| --- | --- | --- | --- |
| DEF-002 | Previous preview not cleared after new upload; Download button inactive | Exploratory testing after BB-05/BB-06 | `docs/defects/DEF-002.md` (in progress, branch `fix/def-002`) |

![DEF-002 stale preview](evidence/black-box/def-002-stale-preview.png)

## 7. Summary

| Executed | Passed | Failed |
| --- | --- | --- |
| 3 of 6 | 3 | 0 |

## References

- [Test Plan](TEST_PLAN.md)
- Software Testing, 5th Edition. Chapter 4: Test Analysis and Design
