import { _electron as electron } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { readFileSync } from 'node:fs';
import { categories, terms } from '../src/data/terms.js';
import { explanations } from '../src/data/explanations.js';

const profile = path.resolve('.cache/test-desktop-profile');
const executablePath = process.argv[2] ? path.resolve(process.argv[2]) : undefined;
await fs.mkdir('test-results', {recursive:true});
let app;
try {
  app = await electron.launch({
    ...(executablePath ? {executablePath, args:[`--user-data-dir=${profile}`]} : {args:[process.cwd(), `--user-data-dir=${profile}`]}),
    env:Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'ELECTRON_RUN_AS_NODE')),
  });
  const page = await app.firstWindow();
  const errors = [], requests = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => {if (/^https?:/.test(r.url())) requests.push(r.url());});
  await page.locator('h1').waitFor();
  await page.evaluate(() => {localStorage.clear(); location.hash='/library';});
  await page.reload();
  await page.setViewportSize({width:1360,height:900});
  await page.getByRole('heading',{name:'Understand AI. One term at a time.'}).waitFor();
  assert.equal(await page.title(), 'AI Terms — Your field guide to artificial intelligence.');
  assert.equal(await page.locator('.version').innerText(), `v${JSON.parse(readFileSync('package.json','utf8')).version}`);
  assert.equal(await page.locator('.term-row').count(), 200);
  await page.screenshot({path:'test-results/library.png'});
  const search = page.getByRole('searchbox');
  const summary = page.locator('.term-explanation > summary');
  const paragraphs = page.locator('.explanation-text > p');
  for (const [i, query, name] of [[0,'AI','Artificial Intelligence'],[1,'PCA','Principal Component Analysis'],[2,'LSTM','Long Short-Term Memory'],[3,'RAG','Retrieval-Augmented Generation']]) {
    await page.locator('.subject-nav').getByRole('button',{name:new RegExp(categories[i])}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.term-row').length===50);
    assert.equal(await page.locator('.term-row').count(), 50);
    assert.ok((await page.locator('.term-row .category-badge').allTextContents()).every(t=>t===categories[i]));
    await page.screenshot({path:`test-results/subject-${i+1}.png`});
    await search.fill(query);
    assert.equal(await page.locator('.term-row').count(), 1);
    await page.locator('.term-link').click();
    await page.getByRole('heading',{level:1,name:`${name}.`,exact:true}).waitFor();
    const term = terms.find(term=>term.name===name);
    assert.equal(await page.locator('.definition-card > p').innerText(), term.definition);
    assert.equal(await paragraphs.first().isVisible(), false);
    await summary.focus();
    await page.keyboard.press('Enter');
    await paragraphs.first().waitFor({state:'visible'});
    assert.deepEqual(await paragraphs.allTextContents(), explanations.get(term.id));
    await page.keyboard.press('Space');
    await paragraphs.first().waitFor({state:'hidden'});
    if (i===3) await page.screenshot({path:'test-results/definition.png'});
    await page.getByRole('button',{name:'Save term',exact:true}).click();
    await page.getByRole('link',{name:'Back to all terms',exact:true}).click();
    await page.locator('.term-row.is-opened').waitFor();
  }
  const nav = name => page.locator('.primary-nav').getByRole('button',{name,exact:true});
  await nav('Saved terms').click();
  assert.equal(await page.locator('.term-row').count(), 4);
  await page.reload();
  await page.locator('.term-row').first().waitFor();
  assert.equal(await page.locator('.term-row.is-opened').count(), 4);
  await nav('Recently viewed').click();
  assert.equal(await page.locator('.term-row').count(), 4);
  await nav('All terms').click();
  await page.getByRole('button',{name:'S',exact:true}).click();
  assert.ok((await page.locator('.term-name').allTextContents()).every(t=>t.startsWith('S')));
  await page.getByLabel('Sort terms').selectOption('za');
  const sorted = await page.locator('.term-name').allTextContents();
  assert.equal(sorted[0], [...sorted].sort((a,b)=>b.localeCompare(a))[0]);
  await search.fill('does not exist');
  await page.getByRole('heading',{name:'No terms found.'}).waitFor();
  await page.getByRole('button',{name:'Reset filters'}).click();
  await page.keyboard.press('Control+k');
  assert.equal(await search.evaluate(el=>document.activeElement===el), true);
  await page.getByRole('button',{name:'Discover a term',exact:true}).click();
  await page.locator('.definition-card').waitFor();
  await page.getByRole('link',{name:'Back to all terms',exact:true}).click();
  for (const size of [{width:800,height:650},{width:375,height:812},{width:900,height:500}]) {
    await page.setViewportSize(size);
    for (const category of categories) {
      await page.locator('.category-tabs').getByRole('button',{name:category,exact:true}).click();
      assert.equal(await page.locator('.term-row').count(), 50);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), true);
    }
    await page.screenshot({path:`test-results/layout-${size.width}.png`});
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.locator('.term-link').first().click();
  await page.locator('.definition-card').waitFor();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), true);
  await page.setViewportSize({width:375,height:812});
  await summary.click();
  await paragraphs.last().waitFor({state:'visible'});
  assert.equal(await page.locator('.explanation-text').evaluate(el=>el.scrollWidth<=el.clientWidth), true);
  await paragraphs.last().scrollIntoViewIfNeeded();
  await page.screenshot({path:'test-results/explanation-narrow.png'});
  await page.getByRole('button',{name:'Set 2',exact:true}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.term-row').length===200);
  assert.equal(await page.locator('.term-row').count(),200);
  await page.setViewportSize({width:1360,height:900});
  await page.screenshot({path:'test-results/library-set2.png'});
  for (const [i,query,name] of [[0,'MDP','Markov Decision Process'],[1,'DBSCAN','DBSCAN'],[2,'ViT','Vision Transformer'],[3,'KV Cache','Key-Value Cache']]) {
    await page.locator('.subject-nav').getByRole('button',{name:new RegExp(categories[i])}).click();
    await page.waitForFunction(()=>document.querySelectorAll('.term-row').length===50);
    assert.equal(await page.locator('.term-row').count(),50);
    await search.fill(query);
    assert.equal(await page.locator('.term-row').count(),1);
    await page.locator('.term-link').click();
    await page.getByRole('heading',{name:`${name}.`,exact:true}).waitFor();
    assert.ok((await page.locator('.related-card').evaluateAll(links=>links.every(a=>a.hash.includes('set=set-2')))));
    assert.equal(await paragraphs.first().isVisible(), false);
    if(i===3) await page.screenshot({path:'test-results/definition-set2.png'});
    await summary.click();
    await paragraphs.first().waitFor({state:'visible'});
    assert.deepEqual(await paragraphs.allTextContents(), explanations.get(terms.find(term=>term.name===name).id));
    if(i===3) {
      await page.screenshot({path:'test-results/explanation-set2.png'});
      await page.locator('.related-card').first().click();
      await page.waitForFunction(()=>!document.querySelector('.term-explanation').open);
    }
  }
  await page.getByRole('button',{name:'Set 1',exact:true}).click();
  await page.waitForFunction(()=>document.querySelectorAll('.term-row').length===200);
  assert.equal(await page.locator('.term-row').count(),200);
  const security = await app.evaluate(({BrowserWindow})=>{
    const p=BrowserWindow.getAllWindows()[0].webContents.getLastWebPreferences();
    return {nodeIntegration:p.nodeIntegration,contextIsolation:p.contextIsolation,sandbox:p.sandbox};
  });
  assert.deepEqual(security,{nodeIntegration:false,contextIsolation:true,sandbox:true});
  assert.deepEqual(errors,[]); assert.deepEqual(requests,[]);
  console.log('PASS: four subjects, search, definition pages, opened colors, bookmarks, history, persistence, sorting, filters, keyboard shortcut, responsive layouts, offline operation and Electron isolation.');
} finally { await app?.close(); }
