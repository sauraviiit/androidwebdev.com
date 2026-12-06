import { serializeJsonLd, type JsonLdThing } from "@/lib/seo/schema";

export function JsonLd({ data }: { data: JsonLdThing | JsonLdThing[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
