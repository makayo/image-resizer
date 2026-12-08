# White-Box Testing Report

AD361 Application Testing | Final Project

- **Application:** Image Resizer
- **GitHub Issue:** #5
- **Branches:** `test/white-box-testing` (WB-01, WB-02), `test/white-box-branches` (WB-03, WB-04)
- **Test Dates:** November 30, 2026 (WB-01, WB-02); December 5, 2026 (WB-03, WB-04)
- **Status:** Complete

## 1. Test Scope

White-box testing evaluates the internal application logic in `src/App.jsx` using statement and branch testing.

## 2. Testing Tools

- Vitest 5.1.2
- V8 Coverage 5.1.2
- React Testing Library 16.3.3
- jsdom 31.0.1

## 3. Test Design and Results

| ID     | Target              | Expected Result                                      | Actual Result | Status  |
| ------ | ------------------- | ---------------------------------------------------- | ------------- | ------- |
| WB-01  | Image processing    | Preview and download available; processing completes | As expected   | Pass    |
| WB-02a | Byte formatting     | 512 B                                                | 512 B         | Pass    |
| WB-02b | Kilobyte formatting | 2.0 KB                                               | 2.0 KB        | Pass    |
| WB-02c | Megabyte formatting | 1.00 MB                                              | 1.00 MB       | Pass    |
| WB-03  | Resize branch       | 2000×1000 image at 500 px drawn as 500×250            | 500×250       | Pass    |
| WB-04  | No-resize branch    | 400×300 image at 500 px drawn as 400×300 (unchanged)  | 400×300       | Pass    |
| WB-05  | Decode error branch (DEF-003 regression) | Alert shown, Resize re-enabled, no preview | As expected | Pass |

Automated test implementation: [`tests/App.test.jsx`](../tests/App.test.jsx).

## 4. Code Coverage

Final coverage measured using the V8 coverage provider.

| Coverage Metric    | Result |
| ------------------ | -----: |
| Statement Coverage | 90.76% |
| Branch Coverage    | 89.47% |
| Function Coverage  | 66.66% |
| Line Coverage      | 93.44% |

- Test executions: 7
- Passed: 7
- Failed: 0

### Coverage Evidence

- [HTML Coverage Report](../coverage/index.html)
- [Source Coverage Report](../coverage/App.jsx.html)
- [JSON Coverage Summary](../coverage/coverage-summary.json)

### Uncovered Logic

WB-03 and WB-04 raised branch coverage from 83.33% to 88.88% by exercising both outcomes of the resize condition `if (w > maxDim || h > maxDim)`. Statement and line coverage are unchanged because WB-01 already executed the resize statements; WB-03 adds assertions on the resulting dimensions, and WB-04 covers the false outcome.

Remaining uncovered code (lines 104–167) consists of UI event handlers: drag-and-drop (`onDrop`, `onDragOver`), the drop-zone click, and the two slider `onChange` handlers. Remaining uncovered branches include rejecting a non-image file, `processImage` with no image loaded, and a `null` blob from `toBlob`. These are exercised through black-box testing.

### Loop Testing

Not applicable because the application component contains no explicit loops.

## 5. Testing Limitations

Image decoding and Canvas API operations are mocked to provide deterministic testing of internal logic. Actual image compression and browser behavior are evaluated through black-box testing.

## 6. Test Execution

```bash
npm test
npm run test:coverage
```

## 7. Conclusion

All seven automated test executions passed. Statement, branch and loop testing requirements are satisfied (loop testing not applicable).

Final coverage: 90.76% statements, 89.47% branches, 66.66% functions, 93.44% lines.

WB-05 was added with the DEF-003 correction (AI-03) and covers the new `img.onerror` handler.

## References

- [Test Plan](TEST_PLAN.md)
- Software Testing, 5th Edition — Chapter 4: Test Analysis and Design
