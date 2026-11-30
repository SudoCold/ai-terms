import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { categories, terms, sets, termsForSet, filterTerms, dailyTerm } from '../src/data/terms.js';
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
test('Set 1 exactly preserves all version 1.0.0 term fields and definitions', () => {
  const original = termsForSet('set-1').map(({set,...term})=>term);
  assert.equal(createHash('sha256').update(JSON.stringify(original)).digest('hex'), 'c923a779f7f6923b905d48037547dc0b1c8935d1d651c9d6286ac88480120f51');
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
