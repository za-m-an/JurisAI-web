import { describe, expect, it } from "vitest";
import { sanitizeNextPath } from "@/lib/safe-redirect";
import { validateAvatarDataUri } from "@/lib/avatar";
import { detectAndValidateFileType } from "@/lib/extract";

describe("Security and Compliance Helpers", () => {
  it("sanitizeNextPath allows safe local paths and blocks open redirects", () => {
    expect(sanitizeNextPath("/analyze")).toBe("/analyze");
    expect(sanitizeNextPath("/lawyers?region=BD")).toBe("/lawyers?region=BD");
    expect(sanitizeNextPath("//evil.com")).toBe("/dashboard");
    expect(sanitizeNextPath("https://evil.com/phish")).toBe("/dashboard");
    expect(sanitizeNextPath("/\\evil.com")).toBe("/dashboard");
    expect(sanitizeNextPath("javascript:alert(1)")).toBe("/dashboard");
    expect(sanitizeNextPath("/console")).toBe("/dashboard");
    expect(sanitizeNextPath("/login")).toBe("/dashboard");
  });

  it("validateAvatarDataUri accepts valid PNG/JPEG/WebP and rejects SVG or external URLs", () => {
    const validPng =
      "data:image/png;base64," +
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]).toString("base64");
    expect(validateAvatarDataUri(validPng)).toBe(validPng);

    const svgUri = "data:image/svg+xml;base64," + Buffer.from("<svg></svg>").toString("base64");
    expect(() => validateAvatarDataUri(svgUri)).toThrow();

    const disguisedSvg = "data:image/png;base64," + Buffer.from("<svg onload=alert(1)>").toString("base64");
    expect(() => validateAvatarDataUri(disguisedSvg)).toThrow();

    expect(() => validateAvatarDataUri("https://evil.com/avatar.png")).toThrow();
  });

  it("detectAndValidateFileType rejects SVG disguised as .txt or image/svg+xml", () => {
    const svgBytes = new TextEncoder().encode('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
    expect(() => detectAndValidateFileType(svgBytes, "contract.svg", "image/svg+xml")).toThrow();
    expect(() => detectAndValidateFileType(svgBytes, "contract.txt", "text/plain")).toThrow();

    const txtBytes = new TextEncoder().encode("This is a plain text commercial contract.");
    expect(detectAndValidateFileType(txtBytes, "contract.txt", "text/plain").docType).toBe("txt");
  });
});
