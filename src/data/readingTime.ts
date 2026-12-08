// Liczymy tekst właściwego artykułu, nie frontmatter, menu, przypisy ani podpis autora.
// Wynik jest szacunkiem dla 200 słów na minutę; nie wymaga JavaScriptu u czytelnika.
export function articleWordCount(source: string): number {
  const body = source.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)?.[1];
  if (!body) return 0;
  const text = body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<div\b[^>]*class=["']ff-guide__byline["'][^>]*>[\s\S]*?<\/header>/gi, ' </header>')
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<(div|aside|section|p)\b[^>]*class=["'][^"']*ff-guide__(?:byline|author|references|eyebrow)[^"']*["'][^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^{}]*\}/g, ' ')
    .replace(/&(?:#[0-9]+|#x[0-9a-f]+|[a-z]+);/gi, ' ');
  return (text.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) ?? []).length;
}
export function estimateReadingMinutes(words: number): number {
  return Math.max(1, Math.ceil(words / 200));
}
