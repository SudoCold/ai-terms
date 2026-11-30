import { terms } from './data/terms.js';

const known = new Set(terms.map(term => term.id));
export function readIds(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? [...new Set(value.filter(id => known.has(id)))] : [];
  } catch { return []; }
}

export function writeIds(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}

export function readVisitedIds() {
  try {
    // Import known visits from v1 once; an explicit empty list means the user reset them.
    return localStorage.getItem('ai-terms:visited') === null
      ? readIds('ai-terms:recent')
      : readIds('ai-terms:visited');
  } catch { return []; }
}

export const randomBatchKey = set => `ai-terms:${set}:random-ten`;
export function readRandomBatch(set) {
  try {
    // Only Set 1 can import the pre-library version's stable study set.
    const key = randomBatchKey(set);
    const source = localStorage.getItem(key) === null && set === 'set-1' ? 'ai-terms:random-ten' : key;
    const batch = readIds(source).filter(id => terms.some(term => term.id === id && term.set === set));
    return batch.length <= 10 ? batch : [];
  } catch { return []; }
}

export function readActiveSet() {
  try { return localStorage.getItem('ai-terms:active-set') === 'set-2' ? 'set-2' : 'set-1'; }
  catch { return 'set-1'; }
}
export function writeActiveSet(set) {
  try { localStorage.setItem('ai-terms:active-set', set); return true; }
  catch { return false; }
}
