import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { preview } from 'vite';

const base = process.env.VITE_BASE || '/';
const server = process.env.TEST_URL ? null : await preview({ preview: { host: '127.0.0.1', port: 4173 } });
const url = process.env.TEST_URL || 'http://127.0.0.1:' + server.httpServer.address().port + base;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const errors = [];
const checked = async page => {
  page.setDefaultTimeout(12_000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(r.url()); });
  return page;
};

try {
  const page = await checked(await browser.newPage({ reducedMotion: 'reduce' }));
  await page.goto(new URL('overview.html', url).href);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('script[src]').count(), 0, 'Overview should be static');
  const schema = JSON.parse(await page.locator('[type="application/ld+json"]').textContent());
  assert.equal(schema.name, 'Jayesh Kumar Singh');
  assert.equal(await page.locator('article').count(), 3);
  assert.equal(await page.locator('a[href="https://github.com/Jayesh049/soft-wellness"]').count(), 1);
  assert.equal(await page.locator('a[href*="mcp-server-amber-two"]').count(), 0);
  assert.equal(await page.locator('a[href$="#try-the-mcp-server"]').count(), 1);
  for (const width of [320, 375, 390, 430, 768, 1024, 1366, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    for (const link of await page.locator('a[href^="#"]').all()) {
      const target = await link.getAttribute('href');
      if (target === '#main') { await link.focus(); await link.press('Enter'); }
      else await link.click();
      assert.equal(new URL(page.url()).hash, target);
      assert.equal(await page.locator(target).count(), 1);
    }
    for (const disclosure of await page.locator('summary').all()) {
      await disclosure.focus();
      await disclosure.press('Enter');
      assert.ok(await disclosure.evaluate(el => el.parentElement.open));
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at ' + width);
      await disclosure.press('Space');
      assert.ok(await disclosure.evaluate(el => !el.parentElement.open));
    }
    console.log('Navigation and keyboard disclosures OK at', width);
  }
  for (const image of await page.locator('img').all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(el => el.decode());
    assert.ok(await image.getAttribute('alt') !== null);
  }
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[download]').click()]);
  assert.deepEqual(await readFile(await download.path()), await readFile('public/Resume.pdf'));
  console.log('Resume matched byte for byte');
  await page.close();

  // Use an isolated context. No messages may leave the test browser.
  const lab = await checked(await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'reduce' }));
  let sent = 0;
  await lab.route('**/*', route => {
    if (route.request().method() === 'POST') {
      assert.equal(new URL(route.request().url()).hostname, 'api.web3forms.com');
      sent++;
      return route.fulfill({ json: { success: sent === 2 } });
    }
    return route.continue();
  });
  await lab.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith('webgl') ? null : get.call(this, type, ...args);
    };
  });
  await lab.goto(url);
  await lab.locator('.hero-canvas').waitFor({ state: 'attached' });
  assert.equal(await lab.locator('a[href$="overview.html"]').count(), 1);
  console.log('Interactive portfolio is the homepage');
  assert.equal(await lab.locator('.chip[data-id]').count(), 20);
  assert.equal(await lab.locator('#hero video').count(), 1);
  assert.equal(await lab.locator('script[src*="/three-"],script[src*="/SkyScene-"]').count(), 0);
  const jumps = lab.locator('.section-jumps a[href^="#"]');
  assert.equal(await jumps.count(), 6);
  for (const link of await jumps.all()) {
    assert.equal(await lab.locator(await link.getAttribute('href')).count(), 1);
  }
  const traces = lab.locator('.project-trace');
  assert.equal(await traces.count(), 3);
  for (const card of await traces.all()) {
    const summary = card.locator('summary');
    await summary.focus();
    await summary.press('Enter');
    assert.ok(await card.evaluate(el => el.open));
    assert.equal(await card.locator('li').count(), 4);
    assert.match(await card.locator('a').getAttribute('href'), /^https:\/\/github\.com\/Jayesh049\//);
    await summary.press('Space');
    assert.ok(await card.evaluate(el => !el.open));
  }
  for (const width of [320,375,390,430,768,900,1024,1366,1440,1920,2560]) {
    await lab.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    assert.ok(await lab.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Interactive overflow at ' + width);
    assert.ok(await lab.locator('.sq-header__row').evaluate(el =>
      [...el.querySelectorAll('a')].every(a => a.getBoundingClientRect().right <= innerWidth+1)
    ), 'Header clipped at ' + width);
  }
  await lab.setViewportSize({ width: 390, height: 844 });
  console.log('Interactive layout, section links and keyboard walkthroughs OK');
  for (const anchor of ['stack', 'film', 'contact']) {
    await lab.goto('about:blank');
    await lab.goto(new URL('#' + anchor, url).href);
    await lab.waitForFunction(id => {
      const rect = document.getElementById(id)?.getBoundingClientRect();
      return rect && rect.top < innerHeight && rect.bottom > 0;
    }, anchor);
    if (anchor === 'stack') {
      assert.equal(await lab.locator('.chip[data-id]').count(), 20);
      const chips = lab.locator('.chip[data-id]');
      for (let i = 0; i < 20; i++) {
        await chips.nth(i).tap();
        await lab.locator('.xp-evidence').waitFor({ timeout: 3000 });
        assert.equal(await lab.locator('.chip[data-landed=true]').count(), i + 1);
        if (i === 0) {
          await lab.getByRole('button', { name: 'Play animation', exact: true }).click();
          await lab.locator('.sky-hero[data-running=true]').waitFor();
          await lab.getByRole('button', { name: 'Skip to the result', exact: true }).click();
          await lab.locator('.xp-evidence').waitFor();
          assert.equal(await lab.locator('.chip[data-landed=true]').count(), 1);
        }
        await lab.locator('.xp-actions button').first().click();
      }
      await lab.locator('.xp-final button').click();
      assert.equal(await lab.locator('.chip[data-landed=true]').count(), 0);
      console.log('All 20 technology cards, animation opt-in, skip and restart OK without WebGL');
    }
    if (anchor === 'film') {
      const next = lab.locator('.fs-step--next');
      for (let step = 1; step <= 4; step++) {
        await lab.locator('#film [role=status]').filter({ hasText: 'Step ' + step + ' of 4' }).waitFor();
        await next.click();
      }
      await next.filter({ hasText: 'Start again' }).click();
      await lab.locator('#film [role=status]').filter({ hasText: 'Step 1 of 4' }).waitFor();
      console.log('Review deck complete and restarted');
    }
  }
  await lab.locator('#contact button').first().tap();
  await lab.locator('input[name=name]').fill('Test');
  await lab.locator('input[name=email]').fill('test@example.invalid');
  await lab.locator('textarea').fill('Local check');
  await lab.locator('button[type=submit]').click();
  await lab.locator('.cf-status a[href^="mailto:"]').waitFor();
  await lab.locator('button[type=submit]').click();
  await lab.locator('.cf-done').waitFor();
  assert.equal(sent, 2);
  console.log('Contact rejection, fallback and success OK with intercepted responses');
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  server?.httpServer.close();
}
