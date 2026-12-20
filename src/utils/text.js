export function normalizeText(text) {
  if (typeof text !== "string") {
    return "";
  }
  return text.trim();
}
