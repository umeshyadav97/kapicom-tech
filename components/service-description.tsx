const highlightedTerms: Record<string, string[]> = {
  build: ["professional business websites", "e-commerce stores", "custom digital platforms"],
  manage: ["online stores", "marketplace operations", "product listings", "catalogue organisation"],
  grow: ["search engine optimisation", "Google Business Profile management", "social media", "digital advertising"],
  support: ["website updates", "technical troubleshooting", "performance improvements", "ongoing maintenance", "reliable, up to date"],
};

export function ServiceDescription({
  service,
  text,
}: {
  service: string;
  text: string;
}) {
  const terms = highlightedTerms[service] ?? [];
  if (!terms.length) return text;

  const expression = new RegExp(`(${terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(expression).map((part, index) =>
    terms.some((term) => term.toLowerCase() === part.toLowerCase()) ? (
      <span key={index} className="font-semibold text-teal">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
