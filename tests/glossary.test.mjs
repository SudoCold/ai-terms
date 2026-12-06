import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { categories, terms, sets, termsForSet, filterTerms, dailyTerm } from '../src/data/terms.js';
import { explanations } from '../src/data/explanations.js';
import { randomTermIds } from '../src/learning.js';
import { readIds, readVisitedIds, writeIds, readRandomBatch, randomBatchKey, readActiveSet } from '../src/storage.js';

test('400 distinct terms; each library has 50 per subject and concise definitions', () => {
  assert.equal(terms.length, 400);
  assert.equal(new Set(terms.map(t => t.id)).size, 400);
  assert.equal(new Set(terms.map(t => t.name.toLowerCase())).size, 400);
  assert.equal(categories.length, 4);
  for (const set of sets) for (const category of categories) assert.equal(filterTerms({set:set.id,category}).length, 50);
  for (const term of terms) {
    assert.match(term.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(term.definition.length > 70 && term.definition.length < 360, term.name);
    assert.equal(term.definition.match(/[.!?](?:\s|$)/g)?.length, 2, term.name);
    assert.equal(typeof term.abbreviation, 'string');
  }
});
test('every term in both libraries has its own two-paragraph explanation', () => {
  assert.deepEqual([...explanations.keys()].sort(), terms.map(term => term.id).sort());
  assert.equal(new Set([...explanations.values()].flat()).size, terms.length * 2);
  for (const { id, definition } of terms) {
    const paragraphs = explanations.get(id);
    assert.equal(paragraphs.length, 2, id);
    assert.ok(paragraphs.every(paragraph => paragraph.trim().split(/\s+/).length >= 20), id);
    assert.ok(paragraphs.join(' ').length > definition.length, id);
  }
});
test('kid-friendly rewrites preserve both libraries\' original identities for saved progress', () => {
  // Hashes captured from v1.0.1, excluding only the definitions intentionally rewritten in v1.0.2.
  const originals = {
    'set-1': '49dc6480840f1c0ad84dd4f720f82c605843652a93fdccb4858b30a73fe5dca7',
    'set-2': '5b9e1e64cb9f1cb2cf9a7fe7d6f2fcc0e31ba4e8c3a16aca09d56918585c1131',
  };
  for (const [set, expected] of Object.entries(originals)) {
    const identities = termsForSet(set).map(({definition,...identity})=>identity);
    assert.equal(createHash('sha256').update(JSON.stringify(identities)).digest('hex'), expected, set);
  }
});
test('search handles names, abbreviations, punctuation, subjects, letters and empty results', () => {
  assert.equal(filterTerms({query:'rAg'})[0].name, 'Retrieval-Augmented Generation');
  assert.equal(filterTerms({query:'a*'})[0].name, 'A-Star Search');
  assert.equal(filterTerms({set:'set-1',query:'neural network', category:categories[2]}).length, 3);
  assert.deepEqual(filterTerms({set:'set-2',query:'Retrieval-Augmented Generation'}), []);
  assert.equal(filterTerms({set:'set-2',query:'KV Cache'})[0].name, 'Key-Value Cache');
  assert.ok(filterTerms({category:categories[1], letter:'C'}).every(t => t.name.startsWith('C')));
  assert.deepEqual(filterTerms({query:'no-such-concept'}), []);
  assert.deepEqual(filterTerms({ids:[]}), []);
  assert.equal(filterTerms({ids:['token']})[0].name, 'Token');
  assert.equal(dailyTerm(new Date(2026,11,1)), dailyTerm(new Date(2026,11,1,23)));
});
test('each shuffle covers only its library, never overlaps the other, and handles exhaustion independently', () => {
 for (const set of sets) {
  const pool = termsForSet(set.id);
  const otherIds = new Set(terms.filter(t=>t.set!==set.id).map(t=>t.id));
  const visited = [];
  while (visited.length < pool.length) {
    const before = [...visited];
    const batch = randomTermIds(visited,set.id);
    assert.equal(new Set(batch).size, batch.length);
    assert.ok(batch.every(id => !visited.includes(id)));
    assert.ok(batch.every(id => !otherIds.has(id)));
    assert.deepEqual(visited, before);
    visited.push(...batch);
  }
  assert.equal(new Set(visited).size, 200);
  for (let left = 0; left < 10; left++) {
    const opened = pool.slice(0, pool.length - left).map(t => t.id);
    const batch = randomTermIds([...opened,...otherIds],set.id);
    assert.equal(batch.length, left);
    assert.ok(batch.every(id => !opened.includes(id)));
  }
 }
 assert.deepEqual(randomTermIds([], 'missing-library'), []);
});
test('old Random 10 migrates to Set 1 only; corrupt cross-library IDs are filtered', () => {
  const data = new Map([['ai-terms:random-ten','["token","attention","key-value-cache"]']]);
  globalThis.localStorage = {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)};
  assert.deepEqual(readRandomBatch('set-1'),['token','attention']);
  assert.deepEqual(readRandomBatch('set-2'),[]);
  writeIds(randomBatchKey('set-1'),[]);
  assert.deepEqual(readRandomBatch('set-1'),[]);
  writeIds(randomBatchKey('set-2'),['token','key-value-cache','key-value-cache','missing']);
  assert.deepEqual(readRandomBatch('set-2'),['key-value-cache']);
  assert.equal(readActiveSet(),'set-1'); data.set('ai-terms:active-set','set-2');
  assert.equal(readActiveSet(),'set-2');
  delete globalThis.localStorage;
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
