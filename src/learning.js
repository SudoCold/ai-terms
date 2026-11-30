import { terms } from './data/terms.js';

// Shuffle a copy so opening a definition never changes the current study set.
export function randomTermIds(visitedIds = [], set = 'set-1', random = Math.random) {
  const visited = new Set(visitedIds);
  const pool = terms.filter(term => term.set === set && !visited.has(term.id)).map(term => term.id);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 10);
}
