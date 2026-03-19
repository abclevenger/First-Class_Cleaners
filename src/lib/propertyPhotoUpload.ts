/** Limits aligned between client and /api/quote */

export const MAX_PROPERTY_PHOTOS = 8;
export const MAX_PROPERTY_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

const EXT_OK = /\.(jpe?g|png|webp|gif|heic|heif)$/i;

export function validatePropertyPhoto(file: File): string | null {
  if (file.size > MAX_PROPERTY_PHOTO_BYTES) {
    return "Each image must be 5 MB or smaller.";
  }
  if (file.type.startsWith("image/")) {
    return null;
  }
  if (file.type === "" && EXT_OK.test(file.name)) {
    return null;
  }
  return "Please use JPG, PNG, WebP, GIF, or HEIC images.";
}
