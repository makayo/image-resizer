# Black-Box Testing Report

AD361 Application Testing | Final Project

- **Application:** Image Resizer
- **GitHub Issue:** #8
- **Branches:** `test/black-box-testing`, `test/black-box-equivalence-partitioning`
- **Test Dates:** December 5–6, 2026
- **Status:** Complete — all six black-box tests passed

## 1. Test Scope

Black-box testing verifies the resize behavior through the user interface, without reference to the source code. Results are verified on the **downloaded file**, not just the preview.

## 2. Test Environment

| Component | Value |
| --- | --- |
| OS | Windows 11 with WSL2 (Ubuntu) |
| Runtime | Node.js 24, `npm run dev` (Vite) |
| Browser | Microsoft Edge Version 158.0.4370.6 |
| Verification tools | ImageMagick identify (BVA), Windows File Properties (EP) |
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

### Test Design

| Partition | Representative value | Rationale |
| --- | --- | --- |
| Landscape image requiring reduction | 2000×1000 at 650 px | Width-based scaling |
| Portrait image requiring reduction | 1000×2000 at 750 px | Height-based scaling |
| Image smaller than maximum | 400×300 at 800 px | No upscaling |

### Test Cases

Tester: @makayo

Test date: December 6, 2026.

Preconditions: Application running at localhost:5173, quality set to 80%. Downloaded image dimensions verified using Windows File Properties.

| ID | Technique | Requirement | Input and actions | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- | --- | --- |
| BB-01 | Equivalence partitioning | REQ-1, REQ-2 | Upload 2000×1000, set 650 px, resize and download | 650×325 px | 650×325 px | Pass |
| BB-02 | Equivalence partitioning | REQ-1, REQ-2 | Upload 1000×2000, set 750 px, resize and download | 375×750 px | 375×750 px | Pass |
| BB-03 | Equivalence partitioning | REQ-3 | Upload 400×300, set 800 px, resize and download | 400×300 px | 400×300 px | Pass |

### Evidence

| Test ID | Source image | Preview | Download verification |
| --- | --- | --- | --- |
| BB-01 | [Source](evidence/black-box/BB-01-landscape-source-2000x1000.jpg) | [Preview](evidence/black-box/BB-01-preview.png) | [Dimensions](evidence/black-box/BB-01-dimensions.png) |
| BB-02 | [Source](evidence/black-box/BB-02-portrait-source-1000x2000.jpg) | [Preview](evidence/black-box/BB-02-preview.png) | [Dimensions](evidence/black-box/BB-02-dimensions.png) |
| BB-03 | [Source](evidence/black-box/BB-03-small-source-400x300.jpg) | [Preview](evidence/black-box/BB-03-preview.png) | [Dimensions](evidence/black-box/BB-03-dimensions.png) |

All three equivalence partitioning tests passed.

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
| DEF-002 | Previous preview not cleared after new upload; Download button inactive | Exploratory testing after BB-05/BB-06 | `docs/defects/DEF-002.md` (corrected and retested, PR #12 merged) |

![DEF-002 stale preview](evidence/black-box/def-002-stale-preview.png)

## 7. Summary

| Executed | Passed | Failed |
| --- | --- | --- |
| 6 of 6 | 6 | 0 |

## References

- [Test Plan](TEST_PLAN.md)
- Software Testing, 5th Edition. Chapter 4: Test Analysis and Design
