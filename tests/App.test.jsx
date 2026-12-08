import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import App from "../src/App.jsx";

const drawImage = vi.fn();
const mockUrl = "blob:resized-image";

let outputBytes;
let imageWidth;
let imageHeight;
let imageFails;

beforeEach(() => {
  outputBytes = 512;
  imageWidth = 800;
  imageHeight = 600;
  imageFails = false;

  vi.stubGlobal(
    "Image",
    class {
      width = imageWidth;
      height = imageHeight;

      set src(value) {
        this.source = value;
        queueMicrotask(() =>
          imageFails ? this.onerror?.() : this.onload?.(),
        );
      }
    },
  );

  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
  });

  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation(
    (callback) => {
      callback(new Blob([new Uint8Array(outputBytes)], { type: "image/jpeg" }));
    },
  );

  vi.stubGlobal(
    "URL",
    class extends URL {
      static createObjectURL() {
        return mockUrl;
      }
    },
  );
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  drawImage.mockClear();
});

async function uploadAndResize(bytes = 2048) {
  const { container } = render(<App />);

  const file = new File([new Uint8Array(bytes)], "sample.jpg", {
    type: "image/jpeg",
  });

  fireEvent.change(container.querySelector("#file-input"), {
    target: { files: [file] },
  });

  const button = await screen.findByRole("button", {
    name: "Resize",
  });

  fireEvent.click(button);

  await screen.findByAltText("Resized preview");

  return container;
}

describe("White-box statement testing", () => {
  it("WB-01: executes successful image processing", async () => {
    await uploadAndResize();

    expect(drawImage).toHaveBeenCalled();

    expect(screen.getByAltText("Resized preview")).toHaveAttribute(
      "src",
      mockUrl,
    );

    expect(screen.getByRole("link", { name: "Download" })).toHaveAttribute(
      "href",
      mockUrl,
    );

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Resize" })).toBeEnabled();
    });
  });

  it.each([
    [512, "512 B"],
    [2048, "2.0 KB"],
    [1048576, "1.00 MB"],
  ])("WB-02: formats %i bytes as %s", async (bytes, expected) => {
    outputBytes = bytes;

    await uploadAndResize();

    expect(screen.getByText(`Original: 2.0 KB`)).toBeInTheDocument();

    expect(
      screen.getByText(`Output: ${expected}`, {
        exact: false,
      }),
    ).toBeInTheDocument();
  });
});

describe("White-box branch testing", () => {
  it("WB-03: resizes an image larger than the max dimension proportionally", async () => {
    imageWidth = 2000;
    imageHeight = 1000;

    const container = await uploadAndResize();
    const canvas = container.querySelector("canvas");

    // Default max dimension is 500 px: 2000x1000 -> 500x250
    expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 500, 250);
    expect(canvas.width).toBe(500);
    expect(canvas.height).toBe(250);
  });

  it("WB-04: keeps the original size of an image within the max dimension", async () => {
    imageWidth = 400;
    imageHeight = 300;

    const container = await uploadAndResize();
    const canvas = container.querySelector("canvas");

    // 400x300 fits within 500 px, so the resize branch is skipped
    expect(drawImage).toHaveBeenCalledWith(expect.anything(), 0, 0, 400, 300);
    expect(canvas.width).toBe(400);
    expect(canvas.height).toBe(300);
  });
});

describe("DEF-003 regression", () => {
  it("WB-05: stops processing and shows an error when the image cannot be decoded", async () => {
    imageFails = true;

    const { container } = render(<App />);
    const file = new File(["not an image"], "corrupted.jpg", { type: "image/jpeg" });
    fireEvent.change(container.querySelector("#file-input"), {
      target: { files: [file] },
    });
    fireEvent.click(await screen.findByRole("button", { name: "Resize" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "could not be read as an image",
    );
    expect(screen.getByRole("button", { name: "Resize" })).toBeEnabled();
    expect(screen.queryByAltText("Resized preview")).not.toBeInTheDocument();
  });
});
