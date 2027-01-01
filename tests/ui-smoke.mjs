import assert from 'node:assert/strict';
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const server = process.env.UI_BASE_URL ? null : await preview({ server: { host: '127.0.0.1', port: 0 } });
const origin = process.env.UI_BASE_URL ?? `http://127.0.0.1:${server.port}`;
let browser;
try {
  browser = await chromium.launch({ channel: process.env.UI_BROWSER ?? (process.platform === 'win32' ? 'msedge' : 'chrome') });
  for (const design of ['magazine', 'modern']) {
    for (const width of [320, 1280]) {
      const context = await browser.newContext({ baseURL: origin, viewport: { width, height: 800 }, reducedMotion: 'reduce' });
      await context.addInitScript(edition => {
        if (window !== window.top || !/^https?:$/.test(location.protocol)) return;
        localStorage.setItem('mobile-history:privacy', JSON.stringify({ version: 1, theme: true, at: Date.now() }));
        localStorage.setItem('mobile-history:design', edition);
      }, design);
      await context.route('**/*', route => new URL(route.request().url()).origin === new URL(origin).origin ? route.continue() : route.abort());
      const page = await context.newPage();
      page.setDefaultTimeout(9000);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('/catalog/');
      assert.equal(await page.locator('html').getAttribute('data-design') ?? 'magazine', design);
      // The catalog fetches its Evolution frames on demand; a failed request offers a retry.
      const catalogScene = page.locator('#phone-evolution');
      assert.equal(await catalogScene.locator('[data-evolution-frame]').count(), 0);
      await page.route('**/catalog/evolution/', route => route.abort());
      await page.locator('button[aria-controls=phone-evolution]').click();
      const retry = catalogScene.locator('[data-evolution-retry]');
      await retry.waitFor();
      assert.ok((await retry.boundingBox()).height >= 44);
      await page.unroute('**/catalog/evolution/');
      await retry.click();
      const catalogFrame = catalogScene.locator('[data-evolution-frame][data-active]');
      await catalogFrame.waitFor();
      const firstModel = await catalogFrame.locator('h3').textContent();
      await catalogScene.locator('[data-evolution-next]').click();
      await catalogFrame.locator('h3').filter({ hasNotText: firstModel }).waitFor();
      // Controls inside the fetched frames work too.
      // The year buttons lead to the first model of a year: take a year whose first model has more photos.
      const photoYear = await catalogScene.locator('[data-evolution-step]').evaluateAll(steps => {
        const frames = [...document.querySelectorAll('[data-evolution-frame]')];
        return steps.find(step => step.dataset.evolutionStep > 1 && frames[step.dataset.evolutionStep].querySelector('[data-photo-cycle]'))?.dataset.evolutionYear;
      });
      await catalogScene.locator('[data-evolution-years]').getByRole('button', { name: photoYear, exact: true }).click();
      const cycle = catalogScene.locator(`[data-evolution-frame][data-active][data-evolution-year="${photoYear}"] [data-photo-cycle]`);
      await cycle.click();
      await cycle.locator('[data-photo-position]').filter({ hasText: /^2\// }).waitFor();
      await page.keyboard.press('Escape');
      await catalogScene.waitFor({ state: 'hidden' });
      assert.equal(await page.locator('button[aria-controls=phone-evolution]').evaluate(el => el === document.activeElement), true);
      const filters = page.locator('[data-filter-toggle]');
      if (await filters.isVisible() && await filters.getAttribute('aria-expanded') === 'false') await filters.click();
      const brand = page.locator('[data-select-name="brand"]');
      await brand.locator('[data-select-trigger]').click();
      await brand.locator('[role=option][data-value=Nokia]').click();
      const card = page.locator('[data-phone-card][data-slug=nokia-n95] [data-phone-card-link]');
      await card.click();
      await page.waitForURL('**/phones/nokia-n95/');
      await page.goBack();
      await page.waitForFunction(() => document.activeElement?.closest('[data-phone-card]')?.dataset.slug === 'nokia-n95');
      assert.equal(new URL(page.url()).searchParams.get('brand'), 'Nokia');

      await page.goto('/favorites/');
      await page.locator('[data-favorites-empty]').waitFor();
      assert.equal(await page.locator('[data-phone-card]').count(), 0);
      await page.locator('[data-collection-add]').click();
      await page.locator('[data-collection-search]').fill('нокіа н95');
      await page.locator('[data-collection-choice][data-slug=nokia-n95]').click();
      const period = page.locator('[data-period-dialog]');
      await period.locator('[name=start]').fill('2008');
      await period.locator('[type=submit]').click();
      await page.locator('[data-period-open]').click();
      await period.locator('[name=start]').fill('2009');
      await period.locator('[type=submit]').click();
      await page.reload();
      await page.locator('[data-period-open]').waitFor();
      assert.match(await page.locator('[data-period-label]').innerText(), /2009/);
      assert.equal(await page.locator('[data-phone-card]').count(), 1);
      assert.equal(await page.locator('[data-favorite-toggle]').getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('[data-card-video]').isVisible(), true);
      // Після входу знак акаунта не має закривати кількість телефонів у меню.
      assert.deepEqual(await page.evaluate(() => {
        const signs = [...document.querySelectorAll('[data-account-indicator]')];
        const before = signs.map(sign => sign.dataset.state);
        signs.forEach(sign => { sign.dataset.state = 'in'; });
        const covered = signs.filter(sign => {
          const count = sign.parentElement.querySelector('[data-favorite-count]');
          if (!count.checkVisibility() || !sign.checkVisibility()) return false;
          const a = count.getBoundingClientRect(), b = sign.getBoundingClientRect();
          return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        }).length;
        signs.forEach((sign, i) => { if (before[i]) sign.dataset.state = before[i]; else delete sign.dataset.state; });
        return covered;
      }), 0, 'account sign covers the phone count');
      // Знак акаунта й кількість з’являються без зсуву пунктів меню.
      assert.equal(await page.evaluate(() => {
        const places = () => [...document.querySelectorAll('.header-nav-link')].map(link => link.getBoundingClientRect().x).join();
        const signs = [...document.querySelectorAll('[data-account-indicator]')];
        const states = signs.map(sign => sign.dataset.state);
        signs.forEach(sign => { delete sign.dataset.state; });
        const waiting = places();
        signs.forEach(sign => { sign.dataset.state = 'in'; });
        const ready = places();
        signs.forEach((sign, i) => { if (states[i]) sign.dataset.state = states[i]; else delete sign.dataset.state; });
        return waiting === ready;
      }), true, 'the menu moves when the account sign appears');
      // Name the elements past the right edge, since fonts differ between systems.
      assert.deepEqual(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth ? [] : [...document.querySelectorAll('body *')]
        .filter(el => el.getBoundingClientRect().right > innerWidth + 0.5)
        .map(el => `${el.localName}.${el.getAttribute('class') ?? ''} ${Math.round(el.getBoundingClientRect().right)}px`)), []);

      await page.locator('[data-card-video]').click();
      await page.locator('#card-video-dialog[open]').waitFor();
      await page.keyboard.press('Escape');
      await page.locator('[data-favorite-toggle]').click();
      await page.locator('[data-favorites-empty]').waitFor();
      await page.evaluate(() => localStorage.setItem('mobile-history:favorites', JSON.stringify(['nokia-n95'])));
      await page.reload();
      await page.locator('[data-legacy-item] [data-favorite-toggle]').click();
      await page.locator('[data-favorite-item]:visible [data-period-open]').waitFor();
      assert.equal(await page.locator('[data-legacy-section]').isVisible(), false);

      await page.goto('/');
      const trigger = page.locator('button[aria-controls=phone-evolution]');
      await trigger.click();
      const frame = page.locator('[data-evolution-frame][data-active]');
      const first = await frame.locator('.scene-links a[href*="/phones/"]').getAttribute('href');
      assert.equal(await frame.locator('a[href*="/compare/"]').count(), 0);
      await page.locator('[data-evolution-next]').click();
      const pair = frame.locator('a[href*="/compare/"]');
      await pair.waitFor();
      const params = new URL(await pair.getAttribute('href'), origin).searchParams;
      assert.equal(params.get('a'), first.split('/').at(-2));
      assert.equal(params.get('b'), (await frame.locator('.scene-links a[href*="/phones/"]').getAttribute('href')).split('/').at(-2));
      if (width === 320) {
        await page.setViewportSize({ width, height: 568 });
        const photoHeights = new Set();
        for (let year = 1997; year <= 2026; year++) {
          await page.locator('[data-evolution-years]').getByRole('button', { name: String(year), exact: true }).click();
          const active = page.locator(`[data-evolution-frame][data-active][data-announcement^="${year}"]`);
          await active.waitFor();
          const heading = await active.locator('h3').boundingBox();
          const art = await active.locator('.artwork').boundingBox();
          const controls = await page.locator('[data-evolution-controls]').boundingBox();
          assert.ok(art.height > 0 && art.y + art.height <= heading.y, String(year));
          // The whole story is in view: nothing to scroll inside a frame, nothing cut at the side.
          const story = active.locator('.story');
          const panel = await story.boundingBox();
          assert.ok(panel.y + panel.height <= controls.y + 1 && controls.y + controls.height <= 569, String(year));
          photoHeights.add(Math.round((await active.locator('.photo-surface').boundingBox()).height));
          const hidden = await story.evaluate(el => [el.scrollHeight - el.clientHeight, el.scrollWidth - el.clientWidth]);
          assert.ok(hidden.every(size => size <= 1), `${year}: ${hidden} px out of view`);
          const links = await active.locator('.scene-links').boundingBox();
          assert.ok(links.y >= panel.y - 1 && links.y + links.height <= controls.y + 1, String(year));
          assert.ok(links.x >= 0 && links.x + links.width <= 321, String(year));
        }
        assert.equal(photoHeights.size, 1, `photo height changes between phones: ${[...photoHeights]}`);
      }
      await page.keyboard.press('Escape');
      await page.locator('#phone-evolution').waitFor({ state: 'hidden' });
      assert.equal(await trigger.evaluate(el => el === document.activeElement), true);
      for (const brand of ['nokia', 'siemens']) {
        await page.goto('/brands/' + brand + '/');
        const open = page.locator('button[aria-controls="brand-evolution"]');
        assert.equal(await page.locator('#brand-evolution [data-evolution-frame]').count(), 0);
        await open.click();
        const scene = page.locator('#brand-evolution');
        await scene.locator('[data-evolution-frame][data-active]').waitFor();
        const frames = await scene.locator('[data-evolution-frame]').evaluateAll(items => items.map(el => ({
          year: el.dataset.evolutionYear,
          model: el.querySelector('h3').textContent,
          description: el.querySelector('.description')?.textContent,
          photo: el.querySelector('.artwork img')?.getAttribute('data-evolution-src') || el.querySelector('.artwork img')?.getAttribute('src'),
        })));
        const i = frames.findIndex((f, n) => f.year === frames[n + 1]?.year && f.year !== frames[n - 1]?.year && f.photo && frames[n + 1].photo);
        assert.ok(i >= 0, brand);
        const j = frames.findIndex((f, n) => n > i && f.year !== frames[i].year);
        assert.ok(j > i, brand);
        for (const n of [i, i + 1, j]) {
          const expected = frames[n];
          if (n === i + 1) await scene.locator('[data-evolution-next]').click();
          else await scene.locator('[data-evolution-years]').getByRole('button', { name: expected.year, exact: true }).click();
          const active = scene.locator('[data-evolution-frame][data-active]');
          await active.locator('h3').filter({ hasText: expected.model }).waitFor();
          assert.equal(await active.locator('.year').textContent(), expected.year);
          assert.ok(expected.description && expected.photo);
          assert.equal(await active.locator('.description').textContent(), expected.description);
          assert.equal(await active.locator('.artwork img').first().getAttribute('src'), expected.photo);
        }
        await page.keyboard.press('Escape');
        await scene.waitFor({ state: 'hidden' });
        assert.equal(await open.evaluate(el => el === document.activeElement), true);
      }
      for (const [platform, id] of [['android', 'android-7-0'], ['ios', 'ios-7']]) {
        await page.goto('/operating-systems/' + platform + '/');
        const jump = page.locator('[data-version-jump]');
        assert.equal(await jump.isVisible(), width === 320);
        if (width === 320) await jump.locator('summary').click();
        await page.locator('nav:visible a[href="#version-' + id + '"]').click();
        assert.equal(new URL(page.url()).hash, '#version-' + id);
      }
      // The install button appears only when the browser offers installation, and opens its dialog.
      const install = page.locator('[data-install-open]');
      await page.goto('/about/');
      await page.evaluate(() => {
        const event = new Event('beforeinstallprompt', { cancelable: true });
        event.prompt = async () => { window.installPrompted = true; };
        window.dispatchEvent(event);
      });
      await install.waitFor();
      assert.ok((await install.boundingBox()).height >= 44);
      await install.click();
      assert.equal(await page.evaluate(() => window.installPrompted), true);
      assert.equal(await install.isVisible(), false);

      // A tab left open while a new version was published offers to update, once per version.
      const notice = page.locator('[data-update-notice]');
      const checked = () => page.waitForResponse('**/version.json');
      const returnToTab = () => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
      await page.goto('/about/');
      let response = checked();
      await returnToTab();
      assert.equal((await (await response).json()).version, await notice.getAttribute('data-build'));
      assert.equal(await notice.isVisible(), false);
      await page.route('**/version.json', route => route.fulfill({ json: { version: 'newer' } }));
      await page.reload();
      await returnToTab();
      await notice.waitFor();
      const box = await notice.boundingBox();
      const floating = await page.locator('.feedback-launch').boundingBox();
      assert.ok(box.x >= 0 && box.x + box.width <= floating.x);
      for (const button of await notice.locator('button').all()) assert.ok((await button.boundingBox()).height >= 44);
      await notice.locator('[data-update-close]').click();
      await notice.waitFor({ state: 'hidden' });
      await page.unroute('**/version.json');
      assert.deepEqual(errors, []);
      console.log(`PASS ${design} ${width}px`);
      await context.close();
    }
  }
} finally {
  await browser?.close();
  await server?.stop();
}
