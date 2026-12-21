import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { preview } from 'vite';
import { PHASES } from '../src/store.js';

const base = process.env.VITE_BASE || '/';
const server = await preview({preview:{host:'127.0.0.1',port:4189}});
const url = 'http://127.0.0.1:' + server.httpServer.address().port + base;
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH,
    args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--disable-gpu-compositing',
      '--disable-accelerated-2d-canvas', '--num-raster-threads=1', '--enable-low-end-device-mode']
  });
  const page = await browser.newPage({
    viewport:{width:390,height:780}, reducedMotion:'no-preference'
  });
  const errors = [];
  let navigations = 0;
  page.on('framenavigated', f => { if (f === page.mainFrame()) navigations++; });
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('crash', () => errors.push('Renderer crashed'));
  await page.route('**/*', route => route.request().url().startsWith(url) && route.request().method() === 'GET'
    ? route.continue() : route.abort());
  await page.goto(url+'#stack', {waitUntil:'domcontentloaded'});
  await page.waitForFunction(() => Number(document.querySelector('.hero-canvas')?.dataset.frames) > 12, null, {timeout:60000});
  const chips = await page.locator('.chip[data-id]').all();
  assert.equal(chips.length,20);
  const seen = new Set();
  await page.evaluate(() => {
    const hero = document.querySelector('.sky-hero');
    const host = hero.querySelector('.hero-canvas');
    const canvas = host.querySelector('canvas');
    const context = canvas.getContext('webgl2');
    if (!context) throw Error('Expected a WebGL2 scene');
    const record = window.playback = {canvas,context,lost:0,phases:[],resizes:0};
    canvas.addEventListener('webglcontextlost', () => record.lost++);
    new MutationObserver(entries => { record.resizes += entries.length; })
      .observe(canvas,{attributes:true,attributeFilter:['height','width']});
    new MutationObserver(() => record.phases.push(hero.dataset.phase))
      .observe(hero,{attributes:true,attributeFilter:['data-phase']});
  });
  const sample = () => page.evaluate(() => {
    const host = document.querySelector('.hero-canvas');
    const {canvas,context,lost,phases,resizes} = window.playback;
    const rect = canvas.getBoundingClientRect();
    return {frames:Number(host.dataset.frames), phases, resizes,
      aligned:Math.abs(rect.height-host.clientHeight)<2 && Math.abs(rect.width-host.clientWidth)<2,
      valid:canvas === host.querySelector('canvas') && context === canvas.getContext('webgl2')
        && !lost && !context.isContextLost()};
  });
  const started = Date.now();
  // Start with MCP so the longest and shortest models are exercised together.
  for (const chip of chips.reverse()) {
    const id = await chip.getAttribute('data-id');
    assert.ok(id && !seen.has(id));
    seen.add(id);
    const before = await sample();
    await page.evaluate(() => { window.playback.phases.length = 0; });
    const start = Date.now();
    await chip.press('Enter');
    await page.locator('.sky-hero[data-phase="EXPERTISE"] .xp-actions button').first().waitFor({timeout:75000});
    const after = await sample();
    assert.deepEqual(after.phases, PHASES.slice(1,12),id);
    assert.ok(Date.now()-start > 16000 && after.frames > before.frames+10, id);
    assert.ok(after.valid && after.aligned, JSON.stringify(after));
    assert.equal(after.resizes,0,'Unnecessary WebGL buffer resize');
    assert.equal(await page.locator('.chip[data-landed=true]').count(),seen.size);
    assert.deepEqual(errors,[]);
    console.log(seen.size,id,after.frames-before.frames,'frames',Date.now()-start,'ms');
    await page.locator('.xp-actions button').first().press('Enter');
  }
  await page.locator('.xp-final button').press('Enter');
  assert.equal(await page.locator('.chip[data-landed=true]').count(),0);
  assert.equal(navigations,1);
  assert.deepEqual(errors,[]);
  assert.ok((await sample()).valid);
  console.log('PASS: 20 complete sequences, one page and WebGL context, reset OK.', Date.now()-started,'ms');
} finally {
  await browser?.close();
  await server.httpServer.close();
}
