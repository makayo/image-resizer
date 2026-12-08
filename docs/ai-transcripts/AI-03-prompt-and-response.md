# AI-03 Transcript: DEF-003 Root Cause Analysis

- **Tester:** @livanho
- **AI tool:** Perplexity
- **Date:** December 7, 2026
- **Related:** [AI_PROMPT_LOG.md, section 6](../AI_PROMPT_LOG.md), issue #9

This is the verbatim prompt and the complete, unedited AI response.

## Prompt

````text
Act as a software QA engineer performing defect root cause analysis for a React 19 + Vite image resizer app (software testing course, methodology from "Software Testing, 5th Edition").

Defect DEF-003 (found by negative testing, reproducible):
- Steps: upload an empty (0-byte) .jpg OR a corrupted .jpg (text renamed to .jpg), then click Resize.
- Expected: the app stops processing and shows an error message; the user can upload another image.
- Actual: the button stays on "Resizing..." indefinitely, no preview, no error. Uploading a valid image afterwards recovers.
- Environment: Windows 11, Microsoft Edge, Vite dev server.

The file is accepted because handleFile only checks file.type.startsWith("image/"). Here is the processing function:
  const processImage = useCallback(() => {
    if (!image) return;
    setProcessing(true);
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      let w = img.width;
      let h = img.height;
      if (w > maxDim || h > maxDim) {
        const ratio = Math.min(maxDim / w, maxDim / h);
        w = Math.round(w * ratio);
        h = Math.round(h * ratio);
      }
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, w, h);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            setOutputSize(blob.size);
            const url = URL.createObjectURL(blob);
            setPreview(url);
            setDownloadUrl(url);
          }
          setProcessing(false);
        },
        "image/jpeg",
        quality,
      );
    };
    img.src = image;
  }, [image, quality, maxDim]);

Tasks:
1. Identify the root cause in this code, citing the exact lines. Explain why the "processing" state is never reset.
2. Propose a minimal correction (code), without changing the existing resize logic.
3. Propose one automated test (Vitest + React Testing Library, where the Image object is mocked) that would fail before the fix and pass after it.
4. List any other code paths in this function that could leave processing stuck.
Only use the code and behavior given. Label anything you assume as an assumption.
````

## Complete AI Response

## **Root cause (Task 1\)**

The function sets `img.onload` but never sets `img.onerror`. When the browser can't decode the file, it fires `error` on the `Image`, not `load`. Nothing handles that event, so nothing ever calls `setProcessing(false)`.

Exact lines:

* `setProcessing(true);` is the first line after the guard. It puts the UI into "Resizing...".  
* `img.onload = () => { ... setProcessing(false); }` is the only place the flag is reset, and it sits at the end of the `canvas.toBlob` callback. It runs only if the image decodes.  
* `img.src = image;` starts the load. For a 0-byte or text-as-.jpg file, decoding fails and `error` fires. No `onerror` handler exists, so the event is dropped.

The check `file.type.startsWith("image/")` only looks at the MIME type the browser guesses from the file extension. It doesn't inspect the file content, so these files pass validation (assumption: `image` holds a data URL or blob URL from the uploaded file).

Uploading a valid image afterwards works because `processImage` is recreated when `image` changes. It starts a new `Image` whose `onload` does fire. The stuck state is an unreset flag, not a corrupted state.

## **Minimal fix (Task 2\)**

The resize logic stays unchanged. The fix adds an `error` state and an `onerror` handler. It assumes a `setError` state setter exists or is added (assumption).

```
const [error, setError] = useState(null); // assumption: added alongside other state

const processImage = useCallback(() => {
  if (!image) return;
  setError(null);
  setProcessing(true);
  const img = new Image();
  img.onerror = () => {
    setProcessing(false);
    setPreview(null);
    setDownloadUrl(null);
    setError("The file could not be read as an image. Please upload another image.");
  };
  img.onload = () => {
    /* ...existing code unchanged... */
  };
  img.src = image;
}, [image, quality, maxDim]);
```

Render `{error && <p role="alert">{error}</p>}`. The upload input stays enabled, so the user can pick another file.

## **Automated test (Task 3\)**

Assumptions: the component is `App` in `./App`, and the upload input has the label "upload". The Resize button's accessible name is "Resize", or "Resizing..." while processing. Assume `handleFile` reads the file with `FileReader` or `URL.createObjectURL`. Here `URL.createObjectURL` is mocked so `image` gets set.

```
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, describe, it, beforeEach, afterEach, expect } from "vitest";
import App from "./App";

describe("DEF-003 corrupted image", () => {
  const OriginalImage = global.Image;

  beforeEach(() => {
    global.URL.createObjectURL = vi.fn(() => "blob:fake");
    global.Image = class {
      set src(_v) {
        setTimeout(() => this.onerror && this.onerror(new Event("error")), 0);
      }
    };
  });
  afterEach(() => { global.Image = OriginalImage; });

  it("shows an error and resets the button when decoding fails", async () => {
    render(<App />);
    const file = new File([""], "empty.jpg", { type: "image/jpeg" });
    await userEvent.upload(screen.getByLabelText(/upload/i), file);
    await userEvent.click(screen.getByRole("button", { name: /^resize$/i }));

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    await waitFor(() =>
      expect(screen.getByRole("button", { name: /^resize$/i })).toBeEnabled()
    );
    expect(screen.queryByText(/resizing\.\.\./i)).not.toBeInTheDocument();
  });
});
```

Before the fix, the mock fires `error`, nothing handles it, and `findByRole("alert")` times out. The button still reads "Resizing...", so the test fails. After the fix, the alert appears and the button resets, so the test passes.

## **Other paths that can stick processing (Task 4\)**

Based only on the code shown:

1. **Exception inside `onload`.** `canvas` is `canvasRef.current`, which could be `null`. Then `canvas.width = w` throws. `getContext("2d")` can return `null`, so `ctx.drawImage` throws. Either throw happens before `setProcessing(false)`, and the flag stays true.  
2. **Zero-dimension image.** If `img.width` or `img.height` is 0 (for example, an SVG without intrinsic size), `ratio` or the resulting canvas can be 0 or `NaN`. `toBlob` then returns `null`. The `else` path does reset processing, but the user gets no feedback (a silent failure).  
3. **`toBlob` never calls back.** Exceptions or an oversized canvas might prevent the callback. This is an assumption about browser behavior and isn't shown in the code.  
4. **`blob` is null.** `setProcessing(false)` runs, but no error is set. The UI looks idle with no preview and no message, which is a related defect.  
5. **Exception inside the `toBlob` callback.** `URL.createObjectURL` or a setter could throw. `setProcessing(false)` comes last, so it would be skipped. This is unlikely.  
6. **Stale or overlapping runs.** Clicking Resize again, or changing `image` mid-load, lets an old `Image` callback update state after a newer run started. This is an assumption, since no cancellation exists.

A more robust pattern wraps the `onload` body in `try { ... } catch { setError(...); setProcessing(false); }`. It also sets an error when `blob` is null.
