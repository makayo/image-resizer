# AI-Assisted Testing Report

AD361 Application Testing | Final Project

## 1. Project Information

- **Application:** Image Resizer
- **Related Issue:** #9
- **AI Tool:** ChatGPT
- **Tester:** @makayo
- **Date:** December 6, 2026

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
| AI-03 | Partner Contribution | Livan | Pending |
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

## 6. AI-03 — Partner Contribution

Reserved for Livan's AI-assisted testing activity.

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
| Status | Open |
| Suspected cause | Missing image decoding error handling |
| Root cause verification | Pending |
| Correction | Pending |
| Retesting | Pending |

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
| AI-04 | 4 | 4 | 2 | 2 | 1 |
| Total | 10 | 9 | 7 | 2 | 1 |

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
- The suspected root cause of DEF-003 remains unverified.
- Additional drag-and-drop and combined-input testing
  scenarios were recommended but were not executed.
- Partner testing results are pending.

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
