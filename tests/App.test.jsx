import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import App from "../src/App.jsx";

const drawImage = vi.fn();
const mockUrl = "blob:resized-image";

let outputBytes;

beforeEach(() => {
  outputBytes = 512;

  vi.stubGlobal(
    "Image",
    class {
      width = 800;
      height = 600;

      set src(value) {
        this.source = value;
        queueMicrotask(() => this.onload?.());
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
