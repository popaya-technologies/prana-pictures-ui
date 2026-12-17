/** Plain-text fields stop at "<" so an HTML tag can never be formed. */
export function stripScriptTags(value: string) {
  const markupStart = value.indexOf("<");
  return markupStart === -1 ? value : value.slice(0, markupStart);
}
