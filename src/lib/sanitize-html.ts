import sanitizeHtml from "sanitize-html";

const sanitizerOptions: sanitizeHtml.IOptions = {
  allowedTags: [
    "p",
    "br",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "s",
    "ul",
    "ol",
    "li",
    "blockquote",
    "h2",
    "h3",
    "h4",
    "a",
  ],
  allowedAttributes: { a: ["href", "target", "rel"] },
  allowedSchemes: ["http", "https", "mailto"],
  allowProtocolRelative: false,
  transformTags: {
    a: sanitizeHtml.simpleTransform(
      "a",
      { rel: "noopener noreferrer" },
      true,
    ),
  },
};

/** Defence-in-depth for HTML received from the CMS API. */
export function sanitizeCmsHtml(html: string): string {
  return sanitizeHtml(html, sanitizerOptions).trim();
}
