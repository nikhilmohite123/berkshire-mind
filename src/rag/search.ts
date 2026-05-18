import { documentChunks } from "./store-memory.js";

export function keywordSearch(question: string) {
  const keywords = question
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 3);

  const scoredResults = documentChunks.map((chunk) => {
    const content = chunk.content.toLowerCase();

    let score = 0;

    for (const keyword of keywords) {
      const matches = content.match(
        new RegExp(keyword, "g")
      );

      if (matches) {
        score += matches.length;
      }
    }

    return {
      ...chunk,
      score,
    };
  });

  const filtered = scoredResults
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);

  return filtered.slice(0, 5);
}