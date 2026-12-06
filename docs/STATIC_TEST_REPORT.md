# Static Testing Report

## Project Information

- Application: Image Resizer
- Course: AD361 Application Testing
- GitHub Issue: #2
- Baseline Commit: `035ec72`
- Correction Branch: `fix/remove-duplicate-component`

## ST-01: Manual Static Testing

### Scope

Source-code files reviewed:

- `src/App.jsx`
- `src/ImageResizer.jsx`
- `src/main.jsx`

### Findings

| Finding                                           | Recommended Correction                | Status    |
| ------------------------------------------------- | ------------------------------------- | --------- |
| Unused duplicate component                        | Remove redundant `ImageResizer.jsx`   | Corrected |
| Missing opening anchor tag in duplicate component | Remove defective unused component     | Corrected |
| Missing image decoding error handling             | Investigate during black-box testing  | Open      |
| Previous preview not cleared after new upload     | Investigate during functional testing | Open      |

## ST-02: Automated Static Testing

### Tools

- ESLint 10
- Vite 8.0.16
- Windows

### Commands

- `npm ci`
- `npm run lint`
- `npm run build`

### Results

| Test                | Before Correction | After Correction |
| ------------------- | ----------------- | ---------------- |
| ESLint errors       | 1                 | 0                |
| ESLint warnings     | 0                 | 0                |
| Production build    | Pass              | Pass             |
| Modules transformed | 16                | 16               |
| JavaScript bundle   | 194.22 KB         | 194.22 KB        |
| CSS bundle          | 1.78 KB           | 1.78 KB          |

### Original Error

`src/ImageResizer.jsx:201:15`

Parsing error: Unexpected token `>`.

### Correction

Removed the unused `src/ImageResizer.jsx` component after confirming that the active application imports `src/App.jsx`.

### Correction Evidence

ESLint passed without errors following removal. The production build succeeded, and the generated JavaScript and CSS asset hashes remained unchanged.

## Regression Testing

| Test                  | Result |
| --------------------- | ------ |
| Application startup   | Pass   |
| Image upload          | Pass   |
| Dimension adjustment  | Pass   |
| Quality adjustment    | Pass   |
| Image resizing        | Pass   |
| Preview rendering     | Pass   |
| Download verification | Pass   |

## Additional Finding

The dependency installation reported 11 vulnerabilities: four moderate and seven high. These have not been investigated or corrected as part of DEF-001.

## Conclusion

The confirmed static analysis defect was corrected without modifying the active application component. ESLint and production build retests passed.

Related defect report: [DEF-001](defects/DEF-001.md).

Final status: Static testing and functional regression testing passed.
Partner review pending.
