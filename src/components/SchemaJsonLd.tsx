import { useEffect } from "react";

type SchemaPayload = Record<string, unknown> | Record<string, unknown>[];

/**
 * Renders a JSON-LD <script> tag and cleans it up on unmount so
 * subsequent pages don't accumulate stale schema in the head.
 *
 * Pass any object or array of objects from lib/schema.ts:
 *   <SchemaJsonLd data={[localBusinessSchema(), serviceSchema("boudoir")]} />
 */
export default function SchemaJsonLd({
  data,
  id,
}: {
  data: SchemaPayload;
  id: string;
}) {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = `jsonld-${id}`;
    script.text = JSON.stringify(data);
    document.head.appendChild(script);
    return () => {
      const existing = document.getElementById(`jsonld-${id}`);
      if (existing) existing.remove();
    };
  }, [data, id]);

  return null;
}
