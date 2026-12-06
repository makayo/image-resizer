# Image Resizer

A lightweight browser-based image resizer built with React and Vite. Resize photos under 1 MB for GitHub, LinkedIn, and social media profile pictures.

## Features

- Drag and drop or click to upload
- Adjustable max dimension (100–1000px)
- Adjustable quality (10–100%)
- Real-time file size comparison (original vs output)
- Circular preview to match how profile pics display
- One-click download

## Tech Stack

- React
- Vite
- JavaScript
- Canvas API

## Getting Started

```bash
git clone https://github.com/makayo/image-resizer.git
cd image-resizer
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Usage

1. Drop an image or click to select
2. Adjust the max dimension and quality sliders
3. Click Resize
4. Verify output is under 1 MB (green = good)
5. Click Download

## License

MIT

## AD361 — Final Project

### Testing Documentation

| Deliverable | Report | Issue | Pull Request |
|---|---|---|---|
| Test Planning | [Test Plan](docs/TEST_PLAN.md) | [#1](../../issues/1) | [#4](../../pull/4) |
| Static Testing and DEF-001 | [Documentation](../../pull/3) | [#2](../../issues/2) | [#3](../../pull/3) |
| White-Box Testing | [Test Report](docs/WHITE_BOX_TEST_REPORT.md) | [#5](../../issues/5) | [#6](../../pull/6) |
| Code Coverage | [Coverage Report](coverage/index.html) | [#5](../../issues/5) | [#6](../../pull/6) |

### Project Tracking

- [GitHub Issues](../../issues)
- [Pull Requests](../../pulls)

### Test Execution

npm test

npm run test:coverage


