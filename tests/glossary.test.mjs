import test from 'node:test';
import assert from 'node:assert/strict';
import { categories, terms, filterTerms, dailyTerm } from '../src/data/terms.js';
import { randomTermIds } from '../src/learning.js';
import { readIds, readVisitedIds, writeIds } from '../src/storage.js';

test('200 distinct terms, four exact subjects, concise definitions and stable IDs', () => {
  assert.equal(terms.length, 200);
  assert.equal(new Set(terms.map(t => t.id)).size, 200);
  assert.equal(categories.length, 4);
  for (const category of categories) assert.equal(terms.filter(t => t.category === category).length, 50);
  for (const term of terms) {
    assert.match(term.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(term.definition.length > 70 && term.definition.length < 360, term.name);
    assert.equal(term.definition.match(/[.!?](?:\s|$)/g)?.length, 2, term.name);
    assert.equal(typeof term.abbreviation, 'string');
  }
});
test('search handles names, abbreviations, punctuation, subjects, letters and empty results', () => {
  assert.equal(filterTerms({query:'rAg'})[0].name, 'Retrieval-Augmented Generation');
  assert.equal(filterTerms({query:'a*'})[0].name, 'A-Star Search');
  assert.equal(filterTerms({query:'neural network', category:categories[2]}).length, 3);
  assert.ok(filterTerms({category:categories[1], letter:'C'}).every(t => t.name.startsWith('C')));
  assert.deepEqual(filterTerms({query:'no-such-concept'}), []);
  assert.deepEqual(filterTerms({ids:[]}), []);
  assert.equal(filterTerms({ids:['token']})[0].name, 'Token');
  assert.equal(dailyTerm(new Date(2026,11,1)), dailyTerm(new Date(2026,11,1,23)));
});
test('shuffle is unique, never mutates progress, covers the catalog and handles the last 0–9 terms', () => {
  const visited = [];
  while (visited.length < terms.length) {
    const before = [...visited];
    const batch = randomTermIds(visited);
    assert.equal(new Set(batch).size, batch.length);
    assert.ok(batch.every(id => !visited.includes(id)));
    assert.deepEqual(visited, before);
    visited.push(...batch);
  }
  assert.equal(new Set(visited).size, 200);
  for (let left = 0; left < 10; left++) {
    const opened = terms.slice(0, terms.length - left).map(t => t.id);
    const batch = randomTermIds(opened);
    assert.equal(batch.length, left);
    assert.ok(batch.every(id => !opened.includes(id)));
  }
});
test('storage filters damaged/obsolete data; explicit reset stays reset; errors are handled', () => {
  const data = new Map();
  globalThis.localStorage = {getItem:key => data.get(key) ?? null, setItem:(key,value) => data.set(key,value)};
  data.set('ai-terms:recent', '["token","token","obsolete"]');
  assert.deepEqual(readVisitedIds(), ['token']);
  assert.equal(writeIds('ai-terms:visited', []), true);
  assert.deepEqual(readVisitedIds(), []);
  for (const value of ['{broken', '{}', 'null', '3']) {
    data.set('bad', value); assert.deepEqual(readIds('bad'), []);
  }
  globalThis.localStorage = {getItem:() => { throw Error('blocked'); }, setItem:() => { throw Error('full'); }};
  assert.deepEqual(readVisitedIds(), []);
  assert.equal(writeIds('ai-terms:saved', ['token']), false);
  delete globalThis.localStorage;
});
