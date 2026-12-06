import { chromium } from 'playwright-core';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { categories, terms } from '../src/data/terms.js';
import { explanations } from '../src/data/explanations.js';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const executable = path.resolve(process.argv[2] || `release/AI-Terms-${version}-Windows.exe`);
const profile = path.resolve('.cache/portable-test-profile');
async function launch() {
  const server = createServer(); server.listen(0,'127.0.0.1');
  await once(server,'listening'); const port = server.address().port;
  await new Promise(resolve=>server.close(resolve));
  const child = spawn(executable,[`--remote-debugging-port=${port}`,`--user-data-dir=${profile}`],{
    windowsHide:true, stdio:'ignore',
    env:Object.fromEntries(Object.entries(process.env).filter(([k])=>k!=='ELECTRON_RUN_AS_NODE')),
  });
  const exited = once(child,'exit');
  let browser;
  for (const deadline=Date.now()+55000;Date.now()<deadline;) {
    try {
      const response=await fetch(`http://127.0.0.1:${port}/json/version`,{signal:AbortSignal.timeout(700)});
      const endpoint=await response.json();
      browser=await chromium.connectOverCDP(endpoint.webSocketDebuggerUrl); break;
    } catch { await delay(250); }
  }
  if (!browser) { child.kill(); throw Error('Portable app did not open within 55 seconds.'); }
  const page=browser.contexts()[0].pages()[0]; page.setDefaultTimeout(15000);
  await page.bringToFront(); await page.locator('h1').waitFor();
  return {page, async close() {
    await page.evaluate(()=>window.close()).catch(()=>{});
    await browser.close().catch(()=>{});
    await Promise.race([exited,delay(8000)]);
    if(child.exitCode===null) child.kill();
  }};
}
let app;
try {
  app=await launch(); let page=app.page;
  await page.evaluate(()=>{localStorage.clear();location.hash='/library';});
  await page.reload(); await page.locator('.term-row').first().waitFor();
  assert.equal(await page.locator('.version').innerText(), `v${version}`);
  assert.equal(await page.locator('.term-row').count(), 200);
  for (const [i,query,name] of [[0,'AI','Artificial Intelligence'],[1,'PCA','Principal Component Analysis'],[2,'LSTM','Long Short-Term Memory'],[3,'RAG','Retrieval-Augmented Generation']]) {
    await page.locator('.subject-nav').getByRole('button',{name:new RegExp(categories[i])}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.term-row').length===50);
    assert.equal(await page.locator('.term-row').count(), 50);
    await page.getByRole('searchbox').fill(query);
    await page.locator('.term-link').click();
    await page.getByRole('heading',{name:`${name}.`,exact:true}).waitFor();
    assert.equal(await page.locator('.definition-card > p').innerText(),terms.find(term=>term.name===name).definition);
    await page.getByRole('button',{name:'Save term',exact:true}).click();
    await page.locator('.primary-nav').getByRole('button',{name:'All terms',exact:true}).click();
  }
  await page.getByRole('button',{name:'Random 10',exact:true}).click();
  await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  await page.getByRole('heading',{name:'Your next ten are one click away.'}).waitFor();
  assert.equal(await page.locator('.term-row').count(), 0);
  await page.getByRole('button',{name:'Shuffle 10 terms'}).click();
  const ids = await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId));
  assert.equal(ids.length,10); assert.equal(new Set(ids).size,10);
  await page.locator('.term-link').first().click();
  await page.locator('.definition-card').waitFor();
  await page.getByRole('button',{name:'Set 2',exact:true}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.term-row').length===200);
  await page.getByRole('button',{name:'Random 10',exact:true}).click();
  await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  await page.getByRole('heading',{name:'Your next ten are one click away.'}).waitFor();
  await page.getByRole('button',{name:'Shuffle 10 terms'}).click();
  const batch2=await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId));
  assert.equal(batch2.length,10); assert.ok(batch2.every(id=>!ids.includes(id)));
  await page.locator('.term-link').first().click();
  await page.locator('.definition-card').waitFor();
  assert.equal(await page.locator('.definition-card > p').innerText(),terms.find(term=>term.id===batch2[0]).definition);
  await page.locator('.term-explanation > summary').click();
  await page.locator('.explanation-text > p').first().waitFor({state:'visible'});
  assert.deepEqual(await page.locator('.explanation-text > p').allTextContents(), explanations.get(batch2[0]));
  await page.getByRole('button',{name:'Save term',exact:true}).click();
  await app.close(); app=null;
  console.log('Portable launcher opened and closed successfully.');
  app=await launch(); page=app.page;
  assert.equal(await page.getByRole('button',{name:'Set 2',exact:true}).getAttribute('aria-pressed'),'true');
  await page.getByRole('button',{name:'Saved terms',exact:true}).click();
  await page.getByRole('heading',{name:'Good ideas. Worth keeping.'}).waitFor();
  await page.locator('.term-row').first().waitFor();
  assert.equal(await page.locator('.term-row.is-opened').count(),1);
  await page.getByRole('button',{name:'Random 10',exact:true}).click();
  await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  await page.locator('.term-row').first().waitFor();
  assert.deepEqual(await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId)),batch2);
  await page.getByRole('button',{name:'Set 1',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('.library-option[aria-label="Set 1"]').getAttribute('aria-pressed')==='true');
  await page.getByRole('button',{name:'Saved terms',exact:true}).click();
  await page.getByRole('heading',{name:'Good ideas. Worth keeping.'}).waitFor();
  await page.locator('.term-row').first().waitFor();
  assert.equal(await page.locator('.term-row.is-opened').count(),4);
  await page.getByRole('button',{name:'Random 10',exact:true}).click();
  await page.getByRole('heading',{name:'Your random ten',exact:true}).waitFor();
  await page.locator('.term-row').first().waitFor();
  assert.deepEqual(await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId)),ids);
  await page.locator(`.term-row.is-opened[data-term-id="${ids[0]}"]`).waitFor();
  const visited=await page.evaluate(()=>JSON.parse(localStorage.getItem('ai-terms:visited')));
  await page.getByRole('button',{name:'Shuffle 10 terms'}).click();
  await page.waitForFunction(visited=>[...document.querySelectorAll('.term-row')].every(r=>!visited.includes(r.dataset.termId)),visited);
  const batch=await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId));
  await page.getByRole('button',{name:'Reset clicked terms'}).click();
  assert.deepEqual(await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId)),batch);
  await page.reload(); await page.locator('.term-row').first().waitFor();
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('ai-terms:visited'))),[batch2[0]]);
  await page.getByRole('button',{name:'Set 2',exact:true}).click();
  await page.locator(`.term-row.is-opened[data-term-id="${batch2[0]}"]`).waitFor();
  assert.deepEqual(await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId)),batch2);
  assert.ok((await page.locator('.term-row').evaluateAll(rows=>rows.map(r=>r.dataset.termId))).every(id=>!batch.includes(id)));
  console.log(`PASS: v${version} portable executable, four subjects, definitions, bookmarks, opened colors, button-only shuffle, persistent batch across full restart, exclusion of opened terms and persistent reset.`);
} finally {await app?.close();}
