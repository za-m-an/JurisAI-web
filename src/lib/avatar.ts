import { AuthError } from "./auth";

const MAX_AVATAR_BYTES = 1_048_576; // 1 MB

/**
 * Strictly validate avatar data URIs server-side:
 * - Only PNG, JPEG, and WebP base64 data URIs are permitted
 * - Explicitly rejects SVG, HTML, external URLs, and oversized payloads (> 1 MB)
 * - Verifies decoded binary magic bytes match the declared image format
 */
export function validateAvatarDataUri(avatarUrl: string): string {
  const trimmed = avatarUrl.trim();
  if (!trimmed) {
    throw new AuthError(400, "invalid_avatar", "Avatar image payload cannot be empty.");
  }

  const lower = trimmed.toLowerCase();
  if (
    lower.includes("image/svg+xml") ||
    lower.includes("<svg") ||
    lower.startsWith("http://") ||
    lower.startsWith("https://") ||
    lower.startsWith("javascript:")
  ) {
    throw new AuthError(
      400,
      "invalid_avatar",
      "Only PNG, JPEG, or WebP images up to 1 MB are permitted. SVG and external URLs are not allowed."
    );
  }

  const match = trimmed.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    throw new AuthError(
      400,
      "invalid_avatar",
      "Avatar must be a base64-encoded PNG, JPEG, or WebP image."
    );
  }

  const declared = match[1];
  const b64 = match[2];
  const buf = Buffer.from(b64, "base64");

  if (buf.byteLength === 0 || buf.byteLength > MAX_AVATAR_BYTES) {
    throw new AuthError(
      413,
      "avatar_too_large",
      "Avatar image must be 1 MB or smaller."
    );
  }

  const headText = buf.subarray(0, Math.min(buf.byteLength, 512)).toString("utf8").toLowerCase();
  if (headText.includes("<svg") || headText.includes("<script")) {
    throw new AuthError(
      400,
      "invalid_avatar",
      "SVG or script content is not permitted in avatar uploads."
    );
  }

  if (declared === "png") {
    const isPng =
      buf.byteLength >= 8 &&
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a;
    if (!isPng) {
      throw new AuthError(400, "invalid_avatar", "File content does not match PNG format.");
    }
  } else if (declared === "jpeg" || declared === "jpg") {
    const isJpeg = buf.byteLength >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    if (!isJpeg) {
      throw new AuthError(400, "invalid_avatar", "File content does not match JPEG format.");
    }
  } else if (declared === "webp") {
    const isWebp =
      buf.byteLength >= 12 &&
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP";
    if (!isWebp) {
      throw new AuthError(400, "invalid_avatar", "File content does not match WebP format.");
    }
  }

  return trimmed;
}
