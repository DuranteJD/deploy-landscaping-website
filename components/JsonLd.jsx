/**
 * Structured data (JSON-LD) for search engines and AI assistants.
 * `<` is escaped so text in the data can never close the script tag.
 */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
