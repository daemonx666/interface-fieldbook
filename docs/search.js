// Ranked catalog search. skills/interface-fieldbook/scripts/find-prompts.py mirrors this scoring
// for offline use, and scripts/check-search.mjs confirms that both return the same results.
import { aliases } from './aliases.js';
import { groups } from './categories.js';

const categoryNames = new Map(groups.flatMap(group => group.items).map(([id, ...names]) => [id, names]));
const weights = [100, 95, 60, 50, 30]; // names, aliases, tags and category, summary, prompt
const threshold = 34;
const sentence = 5; // Longer queries need no more evidence than this many words.
const han = /[\u3400-\u9fff]/;
const filler = /^(?:an?|the|to|of|in|on|at|by|is|it|as|and|or|for|with|from|that|this|when|how|i|my)$/;

const words = text => text.normalize('NFKC').toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]+/g) ?? [];
const clean = text => words(text).join(' ');

// Chinese has no word breaks, so longer runs are compared as overlapping character pairs.
function tokenize(text) {
  const tokens = [...new Set(words(text).flatMap(word =>
    han.test(word) && word.length > 2 ? [...word.slice(1)].map((character, index) => word[index] + character) : word))];
  const useful = tokens.filter(token => !filler.test(token));
  return useful.length ? useful : tokens;
}

function match(text, token) {
  if (han.test(token)) return text.includes(token) ? 1 : 0;
  if (` ${text} `.includes(` ${token} `)) return 1;
  const stem = token.replace(/(?<=[a-z]{4})(?:ing|ed|es)$|(?<=[a-z]{3})s$/, '');
  if (` ${text}`.includes(` ${stem}`)) return .7;
  return stem.length > 4 && text.includes(stem) ? .5 : 0;
}

function phraseScore(query, name) {
  const [long, short] = name.length > query.length ? [name, query] : [query, name];
  const contained = han.test(short) ? long.includes(short) : ` ${long} `.includes(` ${short} `);
  return contained && short.length > 1 ? 100 * short.length / long.length : 0;
}

export function createSearch(entries) {
  const index = entries.map(entry => {
    const names = [entry.id, ...entry.name].map(clean);
    const others = aliases[entry.id].map(clean);
    const details = [[...(entry.tags ?? []), ...categoryNames.get(entry.category)], entry.summary, entry.recipe];
    return {
      entry,
      phrases: [...names, ...others],
      fields: [names, others, ...details.map(texts => texts.map(clean))].map(texts => texts.join(' ')),
    };
  });

  return text => {
    const query = clean(text);
    const tokens = tokenize(text);
    if (!tokens.length) return [];

    return index.map(({ entry, phrases, fields }) => {
      const phrase = Math.max(...phrases.map(name => phraseScore(query, name)));
      const hits = tokens.map(token => Math.max(...fields.map((field, i) => weights[i] * match(field, token))));
      const overlap = hits.reduce((sum, hit) => sum + hit) / Math.min(tokens.length, sentence);
      return { entry, score: phrase || hits.every(Boolean) || overlap >= threshold ? phrase + overlap : 0 };
    }).filter(result => result.score).sort((a, b) => b.score - a.score).map(result => result.entry);
  };
}
