type JsonLdProps = {
  schema: Record<string, unknown> | Record<string, unknown>[]
}

// Inline JSON-LD is emitted in the server-rendered HTML so crawlers and
// AI assistants can read it without waiting for client-side hydration.
export function JsonLd({ schema }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  )
}
