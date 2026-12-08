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
| Static Testing and DEF-001 | [Static Test Report](docs/STATIC_TEST_REPORT.md) · [DEF-001](docs/defects/DEF-001.md) | [#2](../../issues/2) | [#3](../../pull/3) |
| Black-Box Testing | [Black-Box Test Report](docs/BLACK_BOX_TEST_REPORT.md) | [#8](../../issues/8) | [#11](../../pull/11), [#14](../../pull/14) |
| DEF-002 | [DEF-002](docs/defects/DEF-002.md) | [#8](../../issues/8) | [#12](../../pull/12) |
| White-Box Testing | [White-Box Test Report](docs/WHITE_BOX_TEST_REPORT.md) | [#5](../../issues/5) | [#6](../../pull/6), [#13](../../pull/13) |
| Code Coverage | [Coverage Report](coverage/index.html) (download to view) · [Summary](docs/WHITE_BOX_TEST_REPORT.md#4-code-coverage) | [#5](../../issues/5) | [#13](../../pull/13), [#16](../../pull/16) |
| AI-Assisted Testing and DEF-003 | [AI Prompt Log](docs/AI_PROMPT_LOG.md) · [AI-03 Transcript](docs/ai-transcripts/AI-03-prompt-and-response.md) | [#9](../../issues/9) | [#15](../../pull/15), [#16](../../pull/16) |
| Partner Contributions | [Partner Contribution Summary](docs/PARTNER_CONTRIBUTIONS.md) | [#10](../../issues/10) | — |

### Project Tracking

- [GitHub Issues](../../issues)
- [Pull Requests](../../pulls)

### Test Execution

Requires Node.js 22.22+ or 24.15+.

```bash
npm install
npm test
npm run test:coverage
npm run lint
```
