import { expect, test, type Page } from '@playwright/test';
import { installAnonymousApiStubs } from './api-stubs';

const service = {
  id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
  title: 'Display care',
  slug: 'display-care',
  summary: 'Lines or cracks on your screen.',
  description: 'Our team checks your display and explains suitable repair options.',
  imageMediaId: 'bbbbbbbbbbbbbbbbbbbbbbbb',
  imageUrl: '/icon.svg',
  sortOrder: 1,
  active: true,
  version: 0,
};

async function install(page: Page): Promise<void> {
  await installAnonymousApiStubs(page);
  await page.route('**/api/v1/admin/auth/me', (route) =>
    route.fulfill({
      json: {
        admin: {
          id: 'showcase-owner',
          name: 'Shop Owner',
          email: 'owner@example.test',
          roles: ['OWNER'],
        },
      },
    }),
  );
}

test('published service titles, descriptions and photos reach the homepage and Services page on mobile', async ({
  page,
}, info) => {
  await install(page);
  await page.route('**/api/v1/repair/showcase-services', (route) =>
    route.fulfill({ json: { items: [service] } }),
  );
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const card = page.locator('.repair-service-card');
  await expect(card).toHaveCount(1);
  await expect(card.getByRole('heading', { name: service.title })).toBeVisible();
  await expect(card.getByText(service.summary)).toBeVisible();
  await expect(card.locator('img')).toHaveAttribute('src', service.imageUrl);
  await card.click();
  await expect(page).toHaveURL(/\/services#display-care$/);
  const detail = page.locator('#display-care');
  await expect(detail.getByText(service.description)).toBeVisible();
  await expect(detail.locator('img')).toHaveAttribute('src', service.imageUrl);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: info.outputPath('services-mobile.png'), fullPage: true });
});

test('owner can edit a service, upload its photo, reorder and hide it', async ({ page }) => {
  await install(page);
  let saved = { ...service };
  const writes: Record<string, unknown>[] = [];
  await page.route(
    /\/api\/v1\/(?:admin\/)?repair\/showcase-services(?:\/[^/?]+)?(?:\?.*)?$/,
    async (route) => {
      if (route.request().method() === 'GET') {
        await route.fulfill({
          json: { items: route.request().url().includes('/admin/') || saved.active ? [saved] : [] },
        });
        return;
      }
      const body = route.request().postDataJSON() as Record<string, unknown>;
      writes.push(body);
      saved = { ...saved, ...body, version: saved.version + 1 };
      await route.fulfill({ json: saved });
    },
  );
  await page.route('**/api/v1/admin/media?*', (route) =>
    route.fulfill({ json: { items: [], page: 1, limit: 100, total: 0, totalPages: 0 } }),
  );
  await page.route('**/api/v1/admin/media/images', (route) =>
    route.fulfill({
      status: 201,
      json: {
        media: {
          id: 'cccccccccccccccccccccccc',
          originalFilename: 'service.png',
          originalUrl: '/icon.svg',
          variants: [{ name: 'card', url: '/icon.svg' }],
          status: 'READY',
          width: 100,
          height: 100,
          sizeBytes: 100,
        },
      },
    }),
  );
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/admin/repair/showcase');
  await expect(page.getByRole('heading', { name: 'Repair service cards' })).toBeVisible();
  await page.getByRole('button', { name: 'Edit Display care' }).click();
  await page.getByLabel('Title').fill('Premium screen care');
  await page.getByLabel('Short description').fill('Cracked display and touch issues.');
  await page
    .getByLabel('Full description')
    .fill('We assess your screen, then explain the options.');
  await page
    .getByLabel('Upload service photo')
    .setInputFiles({ name: 'service.png', mimeType: 'image/png', buffer: Buffer.from([1, 2, 3]) });
  await expect(page.getByAltText('Selected service photo preview')).toBeVisible();
  await page.getByLabel('Display order').fill('4');
  await page.getByLabel('Show on website').uncheck();
  await page.getByRole('button', { name: 'Save service' }).click();
  await expect(page.getByRole('status')).toContainText('saved as hidden');
  expect(writes[0]).toMatchObject({
    title: 'Premium screen care',
    imageMediaId: 'cccccccccccccccccccccccc',
    sortOrder: 4,
    active: false,
    expectedVersion: 0,
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
