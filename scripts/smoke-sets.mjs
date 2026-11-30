import { _electron as electron } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { termsForSet } from '../src/data/terms.js';
const one = termsForSet('set-1').map(t=>t.id), two = termsForSet('set-2').map(t=>t.id);
const initialBatch = one.slice(0,10);
const profile = path.resolve('.cache/test-sets-profile');
const executablePath = process.argv[2] ? path.resolve(process.argv[2]) : undefined;
await fs.mkdir('test-results',{recursive:true});
let app;
try {
  app=await electron.launch({
    ...(executablePath ? {executablePath,args:[`--user-data-dir=${profile}`]} : {args:[process.cwd(),`--user-data-dir=${profile}`]}),
    env:Object.fromEntries(Object.entries(process.env).filter(([k])=>k!=='ELECTRON_RUN_AS_NODE')),
  });
  const page=await app.firstWindow(); page.setDefaultTimeout(15000);
  await page.locator('h1').waitFor();
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  const ids=()=>page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId));
  const stored=key=>page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  const select=async name=>{
    await page.getByRole('button',{name,exact:true}).click();
    await page.waitForFunction(name=>document.querySelector(`.library-option[aria-label="${name}"]`)?.getAttribute('aria-pressed')==='true',name);
  };
  const shuffle=async()=>{
    await page.getByRole('button',{name:'Shuffle 10 terms',exact:true}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.term-row').length>0);
  };
  const open=async id=>{
    await page.locator(`.term-row[data-term-id="${id}"] .term-link`).click();
    await page.locator('.definition-card').waitFor();
  };
  const back=async()=>{
    await page.getByRole('link',{name:'Back to random 10',exact:true}).click();
    await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  };
  await page.evaluate(batch=>{
    localStorage.clear();
    localStorage.setItem('ai-terms:random-ten',JSON.stringify(batch));
    localStorage.setItem('ai-terms:visited',JSON.stringify([batch[0],'token']));
    localStorage.setItem('ai-terms:saved',JSON.stringify(['token']));
    localStorage.setItem('ai-terms:recent',JSON.stringify(['token']));
    location.hash='/random?set=set-1';
  },initialBatch);
  await page.reload(); await page.locator('.term-row').first().waitFor();
  assert.deepEqual(await ids(),initialBatch,'Upgrade preserves the exact v1.0.0 batch');
  await page.waitForFunction(()=>localStorage.getItem('ai-terms:set-1:random-ten')!==null);
  assert.deepEqual(await stored('ai-terms:set-1:random-ten'),initialBatch);
  assert.ok((await stored('ai-terms:visited')).includes('token'));
  assert.deepEqual(await stored('ai-terms:saved'),['token']);
  await select('Set 2');
  assert.deepEqual(await ids(),[],'Switching libraries must never shuffle');
  await page.reload(); await page.getByRole('heading',{name:'Your next ten are one click away.'}).waitFor();
  assert.deepEqual(await ids(),[]);
  await shuffle(); const batch2=await ids();
  assert.equal(batch2.length,10); assert.equal(new Set(batch2).size,10);
  assert.ok(batch2.every(id=>two.includes(id)));
  assert.ok(batch2.every(id=>!initialBatch.includes(id)));
  await open(batch2[0]);
  await page.getByRole('button',{name:'Save term',exact:true}).click();
  await back();
  await page.locator(`.term-row.is-opened[data-term-id="${batch2[0]}"]`).waitFor();
  assert.deepEqual(await ids(),batch2);
  await page.reload(); await page.locator('.term-row').first().waitFor();
  assert.deepEqual(await ids(),batch2);
  await select('Set 1'); assert.deepEqual(await ids(),initialBatch);
  await shuffle();
  const batch1=await ids();
  assert.ok(batch1.every(id=>one.includes(id)&&id!==initialBatch[0]&&id!=='token'));
  await select('Set 2'); assert.deepEqual(await ids(),batch2,'Shuffling Set 1 must preserve Set 2');
  await page.locator('.primary-nav').getByRole('button',{name:'Saved terms',exact:true}).click();
  await page.getByRole('heading',{name:'Good ideas. Worth keeping.'}).waitFor();
  await page.locator('.term-row').first().waitFor();
  assert.deepEqual(await ids(),[batch2[0]]);
  await select('Set 1'); await page.locator('.term-row').first().waitFor();
  assert.deepEqual(await ids(),['token']);
  await page.locator('.primary-nav').getByRole('button',{name:'Random 10',exact:true}).click();
  await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  await page.getByRole('button',{name:'Reset clicked terms',exact:true}).click();
  await page.waitForFunction(id=>JSON.parse(localStorage.getItem('ai-terms:visited')).length===1&&JSON.parse(localStorage.getItem('ai-terms:visited'))[0]===id,batch2[0]);
  assert.deepEqual(await ids(),batch1,'Reset must preserve the selected batch');
  assert.deepEqual(await stored('ai-terms:visited'),[batch2[0]],'Reset is confined to Set 1');
  await select('Set 2');
  await page.locator(`.term-row.is-opened[data-term-id="${batch2[0]}"]`).waitFor();
  await page.setViewportSize({width:1360,height:900});
  await page.screenshot({path:'test-results/random-set2.png'});
  // Exhaust Set 1 while leaving Set 2 mostly unopened.
  await page.evaluate(visited=>localStorage.setItem('ai-terms:visited',JSON.stringify(visited)),[...one.slice(0,-3),batch2[0]]);
  await select('Set 1'); await page.reload(); await page.locator('.term-row').first().waitFor();
  await shuffle();
  await page.waitForFunction(()=>document.querySelectorAll('.term-row').length===3);
  const lastBatch = await ids();
  assert.deepEqual((await ids()).sort(),one.slice(-3).sort());
  for(const id of one.slice(-3)) {await open(id);await back();}
  assert.equal(await page.getByRole('button',{name:'Shuffle 10 terms'}).isDisabled(),true);
  await select('Set 2');
  assert.equal(await page.getByRole('button',{name:'Shuffle 10 terms'}).isEnabled(),true);
  assert.deepEqual(await ids(),batch2);
  const allVisited=await stored('ai-terms:visited');
  await shuffle(); const replacement2=await ids();
  assert.ok(replacement2.every(id=>two.includes(id)&&!allVisited.includes(id)));
  assert.deepEqual(await stored('ai-terms:set-1:random-ten'),lastBatch);
  await page.setViewportSize({width:375,height:812});
  assert.equal(await page.getByRole('button',{name:'Set 1',exact:true}).isVisible(),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.screenshot({path:'test-results/sets-mobile.png'});
  await select('Set 1'); await page.reload(); await page.locator('.term-row').first().waitFor();
  assert.equal(await page.getByRole('button',{name:'Shuffle 10 terms'}).isDisabled(),true);
  assert.deepEqual(errors,[]);
  console.log('PASS: v1.0.0 upgrade, independent persisted batches, zero overlap, button-only shuffle, independent bookmarks and resets, library exhaustion, per-library unopened exclusion, reloads, deep links and mobile switcher.');
} finally {await app?.close();}
