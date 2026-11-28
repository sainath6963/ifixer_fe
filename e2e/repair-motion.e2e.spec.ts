import { expect, test } from '@playwright/test';
import { installAnonymousApiStubs } from './api-stubs';

test('all services are reachable with carousel arrows and keyboard at desktop size', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await installAnonymousApiStubs(page);
  await page.goto('/');
  const rail = page.getByRole('region', { name: 'Repair services', exact: true });
  const previous = page.getByRole('button', { name: 'Previous services' });
  const next = page.getByRole('button', { name: 'Next services' });
  await expect(rail.getByRole('link')).toHaveCount(6);
  await expect(previous).toBeDisabled();
  await expect(page.locator('.service-carousel__count')).toHaveText('1–3 / 6');
  await next.click();
  await expect(previous).toBeEnabled();
  await expect(page.locator('.service-carousel__count')).toHaveText('2–4 / 6');
  await previous.click();
  await expect(previous).toBeDisabled();
  await rail.focus();
  await page.keyboard.press('End');
  await expect(next).toBeDisabled();
  await expect(page.locator('.service-carousel__count')).toHaveText('4–6 / 6');
  await page.keyboard.press('Home');
  await expect(previous).toBeDisabled();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.service-carousel__count')).toHaveText('2–4 / 6');
  await rail.getByRole('link').last().focus();
  await expect(rail.getByRole('link').last()).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/services#diagnosis$/);
});

test.describe('touch interaction', () => {
  test.use({ hasTouch: true });
  test('mobile swipe scrolls only the service rail and controls survive resizing', async ({
    page,
    context,
  }, info) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await installAnonymousApiStubs(page);
    await page.goto('/');
    const rail = page.getByRole('region', { name: 'Repair services', exact: true });
    await rail.scrollIntoViewIfNeeded();
    const bounds = await rail.boundingBox();
    if (!bounds) throw new Error('Service rail is missing');
    const session = await context.newCDPSession(page);
    const x = bounds.x + bounds.width * 0.88;
    const y = bounds.y + bounds.height / 2;
    const swipeSettled = rail.evaluate(
      (element) =>
        new Promise<void>((resolve) =>
          element.addEventListener('scrollend', () => resolve(), { once: true }),
        ),
    );
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let step = 1; step <= 8; step++) {
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: x - step * 30, y }],
      });
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await swipeSettled;
    await session.detach();
    await expect.poll(() => rail.evaluate((element) => element.scrollLeft)).toBeGreaterThan(100);
    await expect(page.getByRole('button', { name: 'Previous services' })).toBeEnabled();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await rail.focus();
    await page.keyboard.press('End');
    await expect(page.getByRole('button', { name: 'Next services' })).toBeDisabled();
    await page.screenshot({ path: info.outputPath('services-swipe-mobile.png') });
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator('.service-carousel__count')).toHaveText('4–6 / 6');
    await page.getByRole('button', { name: 'Previous services' }).click();
    await expect(page.getByRole('button', { name: 'Next services' })).toBeEnabled();
  });
});

test('motion reveals content once, responds to pointer movement and respects reduced motion changes', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await installAnonymousApiStubs(page);
  await page.goto('/');
  const phone = page.locator('.phone-scene');
  const device = phone.locator('.phone-scene__device');
  await expect(device).toHaveCSS('animation-name', 'repair-phone-arrive');
  await expect(device).toHaveCSS('animation-iteration-count', '1');
  await phone.hover({ position: { x: 80, y: 80 } });
  await expect
    .poll(() => phone.evaluate((element) => element.style.getPropertyValue('--phone-tilt-y')))
    .not.toBe('');
  await page.locator('#repairs').scrollIntoViewIfNeeded();
  await expect(page.locator('.service-carousel')).toHaveAttribute('data-revealed', 'true');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(device).toHaveCSS('animation-name', 'none');
  await expect(device).toHaveCSS('transform', 'none');
  await expect(page.locator('.service-carousel')).toHaveCSS('animation-name', 'none');
  await expect
    .poll(() => phone.evaluate((element) => element.style.getPropertyValue('--phone-tilt-y')))
    .toBe('');
  await expect(page.locator('.repair-service-card').first()).toBeVisible();
  await page.getByRole('button', { name: 'Next services' }).click();
  await expect(page.locator('.service-carousel__count')).toHaveText('2–4 / 6');
});

test('missing animation observers leave content and navigation usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    Object.defineProperty(window, 'IntersectionObserver', { value: undefined });
    Object.defineProperty(window, 'ResizeObserver', { value: undefined });
  });
  await installAnonymousApiStubs(page);
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /A fresh start/ })).toBeVisible();
  await page.getByRole('button', { name: 'Next services' }).click();
  await expect(page.getByRole('button', { name: 'Previous services' })).toBeEnabled();
  await page.locator('.repair-service-card').last().click();
  await expect(page).toHaveURL(/\/services#diagnosis$/);
});

test('an empty service list does not show empty carousel controls', async ({ page }) => {
  await installAnonymousApiStubs(page);
  await page.route('**/api/v1/repair/showcase-services', (route) =>
    route.fulfill({ json: { items: [] } }),
  );
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'What needs a little care?' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Repair services', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Next services' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /All repair services/ })).toBeVisible();
});

test('both supplied workshop photos load responsively and photo depth follows the pointer', async ({
  page,
}, info) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await installAnonymousApiStubs(page);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const scene = page.locator('.workshop-scene');
    const photos = scene.locator('img');
    await expect(photos).toHaveCount(2);
    for (const photo of await photos.all()) {
      await expect(photo).toBeVisible();
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
        .toBe(true);
      expect(await photo.getAttribute('srcset')).toContain('.webp');
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    if (width === 1440) {
      await scene.hover({ position: { x: 100, y: 100 } });
      await expect
        .poll(() => scene.evaluate((element) => element.style.getPropertyValue('--depth-y')))
        .not.toBe('');
    }
    await page
      .locator('.repair-hero')
      .screenshot({ path: info.outputPath(`workshop-hero-${width}.png`), animations: 'disabled' });
  }
});

test('motion can be paused across routes and reloads, and offscreen scenes stop animating', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await installAnonymousApiStubs(page);
  await page.goto('/');
  const seal = page.locator('.workshop-scene__seal svg');
  await expect(seal).toHaveCSS('animation-play-state', 'running');
  await page.locator('.repair-lab').scrollIntoViewIfNeeded();
  await expect(seal).toHaveCSS('animation-play-state', 'paused');
  await expect(page.locator('.phone-scene__assembly')).toHaveCSS('animation-play-state', 'running');
  await page.getByRole('button', { name: 'Pause animations' }).click();
  await expect(page.locator('.repair-site')).toHaveAttribute('data-motion', 'off');
  await expect(seal).toHaveCSS('animation-name', 'none');
  await expect(page.locator('.phone-scene__assembly')).toHaveCSS('animation-name', 'none');
  await page
    .getByRole('navigation', { name: 'Primary navigation' })
    .getByRole('link', { name: 'Services', exact: true })
    .click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole('heading', { level: 1, name: /Find the right/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Resume animations' })).toBeVisible();
  await page.reload();
  await expect(page.locator('.repair-site')).toHaveAttribute('data-motion', 'off');
  await page.getByRole('button', { name: 'Resume animations' }).click();
  await expect(page.locator('.repair-site')).toHaveAttribute('data-motion', 'on');
  await expect(page.locator('.repair-page-heading')).toHaveAttribute('data-in-view', 'true');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(
    page.getByRole('button', { name: 'Animations reduced by device settings' }),
  ).toBeDisabled();
  await expect(page.locator('.repair-site')).toHaveAttribute('data-motion', 'off');
});

test('public routes share motion without interrupting navigation or booking controls', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 844 });
  await installAnonymousApiStubs(page);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  for (const route of ['/services', '/about', '/contact', '/reels', '/book-repair']) {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.repair-page-heading')).toHaveAttribute('data-revealed', 'true');
    await expect(page.locator('.repair-page-heading')).toHaveAttribute('data-in-view', 'true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  }
  await page.getByRole('button', { name: 'Menu', exact: true }).click();
  await page
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'Contact', exact: true })
    .click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();
  expect(errors).toEqual([]);
});
