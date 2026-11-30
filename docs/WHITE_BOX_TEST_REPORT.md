# White-Box Testing Report

AD361 Application Testing | Final Project

- **Application:** Image Resizer
- **GitHub Issue:** #5
- **Branch:** `test/white-box-testing`
- **Test Date:** November 30, 2026
- **Status:** Preliminary — partner tests pending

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
| WB-03  | Resize branch       | Dimensions reduced proportionally                    | Pending       | Pending |
| WB-04  | No-resize branch    | Original dimensions preserved                        | Pending       | Pending |

Automated test implementation: [`tests/App.test.jsx`](../tests/App.test.jsx).

## 4. Code Coverage

Preliminary coverage measured using the V8 coverage provider.

| Coverage Metric    | Result |
| ------------------ | -----: |
| Statement Coverage | 89.65% |
| Branch Coverage    | 83.33% |
| Function Coverage  | 63.63% |
| Line Coverage      | 92.59% |

- Test executions: 4
- Passed: 4
- Failed: 0

### Coverage Evidence

- [HTML Coverage Report](../coverage/index.html)
- [Source Coverage Report](../coverage/App.jsx.html)
- [JSON Coverage Summary](../coverage/coverage-summary.json)

### Uncovered Logic

The preliminary coverage report identifies uncovered code within lines 96–159. Detailed uncovered statements and branches will be evaluated after the remaining partner tests are implemented.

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

All four preliminary automated test executions passed. Statement and branch coverage were successfully measured.

Final white-box testing results and coverage remain pending completion of WB-03 and WB-04.

## References

- [Test Plan](TEST_PLAN.md)
- Software Testing, 5th Edition — Chapter 4: Test Analysis and Design
