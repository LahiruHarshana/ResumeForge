const stopWords = new Set(["and", "the", "for", "with", "you", "are", "that", "this", "will", "from", "our", "your", "have", "has", "into", "using", "able"]);

export function extractKeywords(text: string, limit = 18) {
  const counts = new Map<string, number>();
  text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word))
    .forEach((word) => counts.set(word, (counts.get(word) ?? 0) + 1));

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word]) => word);
}
