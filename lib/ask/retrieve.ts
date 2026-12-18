import type { Chunk } from "./corpus";

const STOP = new Set(
  "a an and are as at be been but by can did do does for from had has have how i if in into is it its me my of on or she her he his that the their them they this to was were what when where which who why will with you your about tell us".split(
    " ",
  ),
);

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9][a-z0-9.+#-]*/g) ?? [])
    .map((t) => t.replace(/[.-]+$/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

/** Small keyword retriever (TF with an IDF weight). Returns chunks that share real terms with the question. */
export function retrieve(question: string, corpus: Chunk[], k = 4, minScore = 1.5): Chunk[] {
  const q = [...new Set(tokenize(question))];
  if (q.length === 0) return [];

  const docs = corpus.map((c) => ({ chunk: c, tokens: tokenize(`${c.section} ${c.text}`) }));
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d.tokens)) df.set(t, (df.get(t) ?? 0) + 1);

  const scored = docs.map(({ chunk, tokens }) => {
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    let score = 0;
    for (const term of q) {
      const f = tf.get(term) ?? 0;
      if (f === 0) continue;
      const idf = Math.log(1 + docs.length / (df.get(term) ?? 1));
      score += idf * (f / (f + 1.2));
    }
    return { chunk, score };
  });

  return scored
    .filter((s) => s.score >= minScore)
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map((s) => s.chunk);
}
