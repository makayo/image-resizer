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

## 8. Supplementary Quality Slider Testing

- **Tester:** @makayo
- **Date:** December 6, 2026
- **Related Issue:** #9
- **Technique:** Boundary value analysis and comparative testing
- **AI Assistance:** ChatGPT

### Test Objective

Verify that changing image quality affects compression and file size without changing the selected output dimensions or aspect ratio.

### Preconditions

- Application running at localhost:5173.
- Source image: 2000×1000 px.
- Original file size: 218.2 KB.
- Maximum dimension held constant at 650 px.

### Test Results

| ID | Quality | Expected Dimensions | Actual Dimensions | Output Size | Status |
| --- | --- | --- | --- | --- | --- |
| QT-01 | 10% | 650×325 | 650×325 | 8.4 KB | Pass |
| QT-02 | 80% | 650×325 | 650×325 | 27.0 KB | Pass |
| QT-03 | 100% | 650×325 | 650×325 | 118.2 KB | Pass |

QT-02 reuses the verified BB-01 result.
Output sizes are reported by the application.

### Download Verification

| Test | Verified File Size | Dimensions |
| --- | --- | --- |
| QT-01 | 8,604 bytes | 650×325 |
| QT-02 | Not independently measured | 650×325 |
| QT-03 | 120,997 bytes | 650×325 |

### Evidence

- [Source image](evidence/black-box/QT-source-2000x1000.jpg)

| Test | Application Preview | Dimensions | File Size |
| --- | --- | --- | --- |
| QT-01 | [Preview](evidence/black-box/QT-01-quality-10-preview.png) | [Dimensions](evidence/black-box/QT-01-quality-10-dimensions.png) | [Size](evidence/black-box/QT-01-quality-10-size.png) |
| QT-02 | [Preview](evidence/black-box/QT-02-quality-80-preview.png) | [Dimensions](evidence/black-box/QT-02-quality-80-dimensions.png) | App display only |
| QT-03 | [Preview](evidence/black-box/QT-03-quality-100-preview.png) | [Dimensions](evidence/black-box/QT-03-quality-100-dimensions.png) | [Size](evidence/black-box/QT-03-quality-100-size.png) |

### Findings

- Both quality slider boundaries function correctly.
- Output dimensions and aspect ratio remain consistent.
- Lower quality produces smaller files for the selected image.
- Visible compression artifacts appear at 10% quality.
- The 100% output is approximately 14 times larger than the 10% output.
- No quality slider defect was identified.

### Conclusion

All three quality settings produced the expected dimensions.
The boundary output sizes were independently verified using
Windows File Properties.

These supplementary tests address a coverage gap identified
during AI-assisted testing.

## 9. Supplementary Negative Testing

- **Tester:** @makayo
- **Date:** December 6, 2026
- **Related Issue:** #9
- **Technique:** Negative testing and recovery testing
- **AI Assistance:** ChatGPT
- **Environment:** Browser mobile device emulation

### Test Objective

Evaluate file validation, invalid image processing,
error handling, and application recovery.

### Test Results

| ID | Input | Expected Result | Actual Result | Status |
| --- | --- | --- | --- | --- |
| NEG-01 | Unsupported TXT file | Reject file | File not accepted | Pass |
| NEG-02 | Empty JPEG (0 bytes) | Reject with error feedback | Accepted; unresolved Resizing state | Fail |
| NEG-03 | Corrupted JPEG (20 bytes) | Reject with error feedback | Accepted; unresolved Resizing state | Fail |
| NEG-04 | Valid JPEG (800x600) | Recover and process image | Preview and download successful | Pass |

### Recovery Verification

| Parameter | Result |
| --- | --- |
| Source dimensions | 800x600 |
| Maximum dimension | 650 px |
| Quality | 80% |
| Expected dimensions | 650x488 |
| Verified dimensions | 650x488 |
| Original size | 27.1 KB |
| App-reported output size | 11.8 KB |
| Verified output size | 12,051 bytes |
| File format | JPEG |
| Status | Pass |

### Test Evidence

| Test | Input File | Execution Evidence |
| --- | --- | --- |
| NEG-01 | [TXT file](evidence/black-box/NEG-01-non-image.txt) | Manual observation |
| NEG-02 | [Empty JPEG](evidence/black-box/NEG-02-empty.jpg) | [Screenshot](evidence/black-box/NEG-02-empty-image-resizing.png) |
| NEG-03 | [Corrupted JPEG](evidence/black-box/NEG-03-corrupted.jpg) | [Screenshot](evidence/black-box/NEG-03-corrupted-image-resizing.png) |
| NEG-04 | [Valid JPEG](evidence/black-box/NEG-04-valid-recovery-800x600.jpg) | [Preview](evidence/black-box/NEG-04-recovery-preview.png) |

### Download Verification Evidence

- [Downloaded JPEG](evidence/black-box/NEG-04-recovery-output.jpg)
- [File size](evidence/black-box/NEG-04-recovery-size.png)
- [Image dimensions](evidence/black-box/NEG-04-recovery-dimensions.png)

### DEF-003 — Invalid Images Cause Unresolved Resizing State

- **Status:** Corrected and retested (AI-03, @livanho)
- **Proposed severity:** Moderate
- **Proposed priority:** High
- **Affected tests:** NEG-02 and NEG-03
- **Expected:** Invalid images are rejected with appropriate
  error feedback, and the processing state is reset.
- **Actual:** Invalid images are accepted and the application
  remains in the Resizing state during observation.
- **Root cause:** `processImage` in `src/App.jsx` has no
  `img.onerror` handler, so `setProcessing(false)` is never
  called when decoding fails.
- **Correction:** Added an `onerror` handler that resets the
  processing state and shows an error message.
- **Retesting:** NEG-02 and NEG-03 now show the error message
  and the Resize button is re-enabled. NEG-04 still passes.
  Automated regression test WB-05 added.
  See [AI_PROMPT_LOG.md, AI-03](AI_PROMPT_LOG.md).

### Execution Summary

| Metric | Result |
| --- | --- |
| Tests executed | 4 |
| Passed | 2 |
| Failed | 2 |
| Pass rate | 50% |
| Defects identified | 1 |

### Conclusion

Negative testing identified a defect in invalid image
processing and error handling. The application successfully
processed a subsequent valid image.

The AI-assisted test recommendations were manually executed
and verified using application observations, screenshots,
downloaded files, and Windows File Properties.
