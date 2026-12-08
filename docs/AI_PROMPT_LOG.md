# AI-Assisted Testing Report

AD361 Application Testing | Final Project

## 1. Project Information

- **Application:** Image Resizer
- **Related Issue:** #9
- **AI Tools:** ChatGPT (AI-01, AI-02, AI-04), Perplexity (AI-03)
- **Testers:** @makayo (AI-01, AI-02, AI-04), @livanho (AI-03)
- **Dates:** December 6, 2026 (AI-01, AI-02, AI-04); December 7, 2026 (AI-03)

## 2. Objective

Leverage artificial intelligence to support software testing,
improve test coverage, identify overlooked scenarios, and
discover application defects.

AI-generated recommendations were critically evaluated,
refined where necessary, and manually verified before
being accepted as testing results.

## 3. Activity Summary

| ID | Testing Activity | Contributor | Status |
| --- | --- | --- | --- |
| AI-01 | Equivalence Partitioning | @makayo | Executed |
| AI-02 | Coverage Analysis and Boundary Value Testing | @makayo | Executed |
| AI-03 | DEF-003 Root Cause Analysis and Correction | @livanho | Executed |
| AI-04 | Negative Testing and Recovery | @makayo | Executed |

## 4. AI-01 — Equivalence Partitioning

### Testing Context

Existing black-box testing focused primarily on image
dimension boundaries. Additional representative input
partitions were required to evaluate image resizing
and aspect ratio preservation.

### Refined Prompt

Act as a software quality assurance engineer.
Using equivalence partitioning, design black-box test
cases for the Image Resizer application.

Focus on landscape images, portrait images, and images
smaller than the selected maximum dimension.

For each test case, specify the input dimensions,
maximum dimension, quality setting, expected output
dimensions, and expected application behavior.

Ensure the test cases validate aspect ratio preservation
and prevent unintended image enlargement.

### AI Response Summary

The AI recommended three representative input partitions:

- Landscape images exceeding the maximum dimension.
- Portrait images exceeding the maximum dimension.
- Images smaller than the maximum dimension.

The AI recommended verifying proportional resizing,
aspect ratio preservation, and prevention of unintended
image enlargement.

### Human Evaluation and Application

The initial recommendations were reviewed and refined
to include representative landscape and portrait images.

Test parameters were standardized at 80% quality.
Downloaded image dimensions were independently verified
using Windows File Properties.

### Verified Results

| ID | Source Dimensions | Max Dimension | Quality | Output Dimensions | Status |
| --- | --- | --- | --- | --- | --- |
| BB-01 | 2000x1000 | 650 px | 80% | 650x325 | Pass |
| BB-02 | 1000x2000 | 750 px | 80% | 375x750 | Pass |
| BB-03 | 400x300 | 800 px | 80% | 400x300 | Pass |

### AI Output Assessment

| Criterion | Evaluation |
| --- | --- |
| Accuracy | Verified through manual testing |
| Relevance | High |
| Usefulness | High |
| Decision | Accepted with revisions |
| Defects identified | None |

The AI provided a useful foundation for representative
test design. Human review was necessary to refine the
input partitions and verify the actual results.

## 5. AI-02 — Coverage Analysis and Quality Slider Testing

### Testing Context

The existing test plan, static testing report, black-box
testing report, and white-box testing report were reviewed
to identify remaining coverage gaps.

Previous testing primarily evaluated image dimensions
and resizing behavior. Additional verification of the
quality slider and compression behavior was required.

### Refined Prompt

Review the existing test plan, static testing report,
black-box testing report, and white-box testing report
for the Image Resizer application.

Identify coverage gaps and recommend additional high-value
test scenarios that complement existing testing efforts
without duplicating completed work.

Focus on quality slider behavior, compression efficiency,
output file size, and aspect ratio preservation.

Provide structured test cases with input parameters,
expected results, and verification criteria.

### AI Response Summary

The AI identified quality slider behavior as an area
requiring additional testing.

It recommended evaluating:

- Minimum quality at 10%.
- Representative intermediate quality at 80%.
- Maximum quality at 100%.

The source image and maximum dimension were to remain
constant to isolate the effect of image quality on
compression and output file size.

### Human Evaluation and Application

The test configuration was standardized using a
2000x1000 source image and a maximum dimension of 650 px.

An initial discrepancy between application settings
and downloaded image properties was identified during
evidence verification.

The corresponding boundary tests were repeated and
the downloaded image dimensions and file sizes were
verified using Windows File Properties.

### Verified Results

| ID | Quality | Max Dimension | Output Dimensions | App Output Size | Status |
| --- | --- | --- | --- | --- | --- |
| QT-01 | 10% | 650 px | 650x325 | 8.4 KB | Pass |
| QT-02 | 80% | 650 px | 650x325 | 27.0 KB | Pass |
| QT-03 | 100% | 650 px | 650x325 | 118.2 KB | Pass |

QT-02 reused the previously executed BB-01 test.

### Independent File Verification

| Test | Verified File Size |
| --- | --- |
| QT-01 | 8,604 bytes |
| QT-02 | Application-reported size only |
| QT-03 | 120,997 bytes |

### Findings

- Output dimensions remained consistent across quality settings.
- Aspect ratio was preserved.
- Lower quality produced smaller output files.
- Visible compression artifacts appeared at 10% quality.
- The 100% output was approximately 14 times larger
  than the 10% output.
- No quality slider defect was identified.

### AI Output Assessment

| Criterion | Evaluation |
| --- | --- |
| Accuracy | Verified through manual testing |
| Relevance | High |
| Usefulness | High |
| Decision | Accepted with revisions |
| Defects identified | None |

The AI successfully identified a meaningful coverage gap.
Human oversight ensured consistent test parameters and
accurate evidence collection.

Compression results are specific to the selected image
and should not be generalized to every image format
or source image.

## 6. AI-03 — DEF-003 Root Cause Analysis and Correction

### Testing Context

AI-04 negative testing found DEF-003: empty and corrupted
JPEG files leave the application in the "Resizing..." state.
The root cause, correction and retest were still pending.

This activity used AI to support **defect management**:
root cause analysis, a proposed correction, and an
automated regression test.

Context provided to the AI: the DEF-003 steps, expected and
actual results, environment, the `handleFile` MIME check,
and the full `processImage` source code.

### Complete Prompt

The complete prompt and the full, unedited response are in
[`ai-transcripts/AI-03-prompt-and-response.md`](ai-transcripts/AI-03-prompt-and-response.md).

Summary of the prompt's instructions:

1. Identify the root cause, citing exact lines.
2. Propose a minimal correction without changing the resize logic.
3. Propose a Vitest + React Testing Library test that fails before the fix and passes after it.
4. List other code paths that could leave processing stuck.
5. Use only the code given and label assumptions.

### AI Response Summary

- **Root cause:** `processImage` sets `img.onload` but no
  `img.onerror`. When decoding fails the browser fires `error`,
  which is unhandled, so `setProcessing(false)` never runs.
- **Correction:** add an `error` state, clear it at the start
  of `processImage`, and add an `onerror` handler that resets
  processing and shows a message (`role="alert"`).
- **Test:** mock `Image` so it fires `onerror`, then expect an
  alert and an enabled Resize button.
- **Other paths:** exceptions inside `onload`, zero-dimension
  images, a `null` blob with no feedback, and overlapping runs.

### Human Evaluation and Application

| AI suggestion | Decision | Reason |
| --- | --- | --- |
| Root cause: missing `img.onerror` | **Accepted** | Verified in `src/App.jsx`: `setProcessing(false)` is only reached inside `onload` → `toBlob` |
| `onerror` handler + `error` state + `role="alert"` message | **Accepted** | Minimal, resize logic untouched |
| Clear `error` at the start of `processImage` | **Accepted** | Also cleared on a new upload |
| Reset `preview` / `downloadUrl` in `onerror` | **Rejected** | Redundant: the DEF-002 fix already clears them on every new upload |
| Test using `userEvent` and `getByLabelText(/upload/i)` | **Revised** | `@testing-library/user-event` is not installed and the file input has no label. Rewritten as WB-05 using the existing mock and `#file-input` |
| Test mocks `URL.createObjectURL` to load the file | **Rejected** | Incorrect assumption: `handleFile` uses `FileReader`, not object URLs |
| Test imports `./App` | **Revised** | The project imports `../src/App.jsx` from `tests/` |
| `canvasRef.current` could be `null` | **Rejected** | The `<canvas>` is always rendered, so the ref is set before Resize can be clicked |
| `null` blob gives no user feedback | **Accepted as a finding** | Valid observation; recorded for future work, not part of DEF-003 |
| Overlapping runs / `toBlob` never calling back | **Rejected** | Labeled as assumptions by the AI and not reproducible in testing |

### Correction Implemented

`src/App.jsx`:

```jsx
const [error, setError] = useState(null);
// processImage
setError(null);
setProcessing(true);
// ...
img.onerror = () => {
  setProcessing(false);
  setError("This file could not be read as an image. Please choose a valid image.");
};
```

The error message is rendered below the Resize button
with `role="alert"`, and is cleared on a new upload.

### Verified Results

| ID | Type | Input | Expected | Actual | Status |
| --- | --- | --- | --- | --- | --- |
| WB-05 | Automated (white-box) | Mocked image that fails to decode | Alert shown, Resize enabled, no preview | As expected | Pass |
| WB-05 (before fix) | Automated | Same test on the original code | Fails | Failed (alert never appeared) | Confirms the test detects DEF-003 |
| NEG-02 retest | Manual | `NEG-02-empty.jpg` | Error message, button returns to "Resize" | As expected | Pass |
| NEG-03 retest | Manual | `NEG-03-corrupted.jpg` | Error message, button returns to "Resize" | As expected | Pass |
| NEG-04 regression | Manual | Valid 800×600 JPEG after the error | Resized normally, error cleared | As expected | Pass |
| Regression | Automated | `npm test` | All tests pass | 7/7 passed | Pass |

Evidence: [DEF-003 after fix](evidence/defects/def-003-after.png)

### AI Output Assessment

| Criterion | Evaluation |
| --- | --- |
| Accuracy | Root cause correct; test code had 3 incorrect assumptions |
| Relevance | High |
| Usefulness | High |
| Decision | Accepted with revisions |
| Defects corrected | 1 (DEF-003) |

The AI found the root cause quickly and proposed a correct,
minimal fix. Its test could not run as written because it
assumed packages, labels and an upload mechanism that the
project does not use. Comparing each claim with the actual
code was necessary before accepting it.

### AI Tool Disclosure

Claude was used as a secondary assistant to cross-check the Perplexity response against the source code and to help draft this documentation. All results were executed and verified manually.


## 7. AI-04 — Negative Testing and Recovery

### Testing Context

Following equivalence partitioning and boundary value
testing, additional scenarios were considered to evaluate
application resilience, file validation, and error handling.

### Refined Prompt

Act as a software quality assurance engineer and identify
additional negative testing scenarios for the Image
Resizer application.

Focus on unsupported file formats, empty image files,
corrupted images, error handling, and application
recovery following an unsuccessful operation.

Provide representative test files, expected application
behavior, execution steps, and pass/fail criteria.

Identify potential defects based on observed results
and distinguish confirmed behavior from suspected
root causes.

### AI Response Summary

The AI recommended four negative and recovery testing
scenarios:

- Upload an unsupported TXT file.
- Upload an empty JPEG file containing zero bytes.
- Upload a corrupted JPEG file.
- Upload a valid JPEG following an unsuccessful operation.

The AI recommended verifying file rejection, error
feedback, application responsiveness, and recovery.

Representative test files were generated by the AI
and used during manual test execution.

### Human Evaluation and Application

Each test file was manually submitted to the application.

The application behavior was observed, and screenshots
were collected for invalid image processing and
successful recovery.

The recovery output was downloaded and independently
verified using Windows File Properties.

### Verified Results

| ID | Scenario | Expected Behavior | Actual Behavior | Status |
| --- | --- | --- | --- | --- |
| NEG-01 | Unsupported TXT | Reject unsupported file | File not accepted | Pass |
| NEG-02 | Empty JPEG | Reject with error feedback | Unresolved Resizing state | Fail |
| NEG-03 | Corrupted JPEG | Reject with error feedback | Unresolved Resizing state | Fail |
| NEG-04 | Valid JPEG recovery | Process valid image | Preview and download successful | Pass |

### Recovery Verification

| Parameter | Result |
| --- | --- |
| Source dimensions | 800x600 |
| Maximum dimension | 650 px |
| Quality | 80% |
| Expected output | 650x488 |
| Verified output | 650x488 |
| Original file size | 27.1 KB |
| App-reported output size | 11.8 KB |
| Verified output size | 12,051 bytes |
| File format | JPEG |
| Recovery status | Pass |

### Defect Identified

**DEF-003 — Invalid Images Cause Unresolved Resizing State**

Empty and corrupted JPEG files were accepted by the
application. Processing remained in the Resizing state
during observation without generating a preview or
displaying appropriate error feedback.

| Attribute | Classification |
| --- | --- |
| Severity | Moderate (proposed) |
| Priority | High (proposed) |
| Affected tests | NEG-02 and NEG-03 |
| Status | Corrected and retested (see AI-03) |
| Root cause | Missing `img.onerror` handler in `processImage` (verified in AI-03) |
| Correction | `onerror` handler resets processing and shows an error message |
| Retesting | NEG-02 and NEG-03 pass; WB-05 automated regression test passes |

The application successfully processed a subsequent
valid image, demonstrating recovery capability.

The defect is documented in the existing black-box
testing report. No application code changes were made
during this AI-assisted testing activity.

### AI Output Assessment

| Criterion | Evaluation |
| --- | --- |
| Accuracy | Verified through manual testing |
| Relevance | High |
| Usefulness | High |
| Decision | Accepted |
| Tests executed | 4 |
| Passed | 2 |
| Failed | 2 |
| Defects identified | 1 |

The AI-generated testing recommendations were effective
in identifying an actual application defect.

Human verification was necessary to establish the
observed failure behavior and avoid presenting an
unverified root cause as a confirmed finding.

## 8. Overall Testing Results

| Activity | Test Cases | New Executions | Passed | Failed | Defects |
| --- | --- | --- | --- | --- | --- |
| AI-01 | 3 | 3 | 3 | 0 | 0 |
| AI-02 | 3 | 2 | 2 | 0 | 0 |
| AI-03 | 1 automated + 3 retests | 4 | 4 | 0 | 1 corrected |
| AI-04 | 4 | 4 | 2 | 2 | 1 |
| Total | 14 | 13 | 11 | 2 | 1 found, 1 corrected |

QT-02 reused BB-01 and is excluded from the new
execution count to avoid duplicate reporting.

## 9. Evaluation of AI-Assisted Testing

AI assistance contributed to:

- Structured test case generation.
- Identification of coverage gaps.
- Equivalence partitioning.
- Boundary value analysis.
- Negative and recovery testing.
- Generation of representative test input files.
- Defect discovery and documentation.

AI recommendations were not automatically treated
as verified results.

Manual execution and independent verification were
necessary to validate expected behavior, correct
evidence discrepancies, and confirm application defects.

AI supported the testing process but did not replace
human judgment, execution, or quality assurance.

## 10. Limitations

- AI did not independently execute the local application.
- Compression results depend on source image characteristics.
- Additional drag-and-drop and combined-input testing
  scenarios were recommended but were not executed.
- A `null` blob from `toBlob` still gives no user feedback (identified in AI-03, not corrected).

## 11. References

- [Test Plan](TEST_PLAN.md)
- [Static Testing Report](STATIC_TEST_REPORT.md)
- [White-Box Testing Report](WHITE_BOX_TEST_REPORT.md)
- [Black-Box Testing Report](BLACK_BOX_TEST_REPORT.md)
- [Testing Evidence](evidence/black-box/)

## 12. Conclusion

AI-assisted testing improved the breadth and effectiveness
of the Image Resizer testing process.

Three testing activities produced nine distinct manual
test executions, seven passing results, two failing
results, and one confirmed application defect.

The testing demonstrated the value of combining
AI-generated recommendations with structured manual
execution, independent verification, and critical
evaluation.

## 13. Prompt Documentation Note

The refined prompts in this report represent professionally
structured versions of the original conversational requests.

AI responses are presented as summaries of the original
recommendations and testing guidance.

These sections are not verbatim conversation transcripts.
Original prompts and complete responses must be retained
separately where required by the project acceptance criteria.

AI-03 includes the verbatim prompt and complete response in
[`ai-transcripts/AI-03-prompt-and-response.md`](ai-transcripts/AI-03-prompt-and-response.md).
