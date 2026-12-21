import { Page, expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.tile').first()).toBeVisible();
});

test('search by component name, filter by style and navigate browser history', async ({
  page,
}) => {
  const search = page.getByRole('searchbox');
  await page.keyboard.press('/');
  await expect(search).toBeFocused();
  await search.fill('SiHeartIcon');
  await page.getByRole('button', { name: /^Tabler Icons/ }).click();
  await page.getByRole('button', { name: /^filled$/i }).click();
  await expect(page.locator('.tile').first()).toHaveAccessibleName(
    'heart · Tabler Icons · filled',
  );
  await page.reload();
  await expect(search).toHaveValue('SiHeartIcon');
  await page.locator('.tile').first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('pre')).toContainText(
    '@semantic-icons/tabler-icons/filled',
  );
  await page.goBack();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await search.fill('no-such-icon-xyz123');
  await expect(page.getByText('No icons found')).toBeVisible();
  await page.getByText('Clear filters').click();
  await expect(search).toHaveValue('');
});

test('customization, deep links, keyboard close and SVG download', async ({
  page,
}) => {
  const house = page.getByRole('button', {
    name: 'house · Lucide',
    exact: true,
  });
  await house.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.getByLabel('Preview size').press('End');
  await page.getByLabel('Stroke width').press('End');
  await page.getByLabel('Preview color').fill('#cc0044');
  await dialog.getByRole('button', { name: 'Template', exact: true }).click();
  await expect(dialog.locator('pre')).toContainText('width="112"');
  await expect(dialog.locator('pre')).toContainText('stroke-width="4"');
  await expect(dialog.locator('pre')).toContainText('#cc0044');
  await dialog.getByRole('button', { name: 'SVG', exact: true }).click();
  await expect(dialog.locator('pre')).toContainText(
    'xmlns="http://www.w3.org/2000/svg"',
  );
  const download = page.waitForEvent('download');
  await dialog.getByText('Download SVG').click();
  expect((await download).suggestedFilename()).toBe('house.svg');
  const link = page.url();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(house).toBeFocused();
  await page.goto(link);
  await expect(dialog.locator('pre')).toContainText('SiHouseIcon');
});

test('favorites, theme and view persist on this device', async ({ page }) => {
  await page
    .getByRole('button', { name: 'Add to favorites: house', exact: true })
    .click();
  await page.getByLabel('List view').click();
  await page.getByLabel('Dark mode').click();
  await page.getByRole('link', { name: 'Favorites, 1' }).click();
  await page.reload();
  await expect(page.getByLabel('Light mode')).toBeVisible();
  await expect(page.locator('.rows .tile')).toHaveCount(1);
  await page
    .getByRole('button', { name: 'Remove from favorites: house' })
    .click();
  await expect(page.getByText('No favorites yet')).toBeVisible();
});

test('mobile library picker, brand names and guide', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 720 });
  await page
    .getByRole('combobox', { name: 'Library' })
    .selectOption('simple-icons');
  await page.getByRole('searchbox').fill('github');
  await page.locator('.tile').first().click();
  await expect(page.locator('pre')).toContainText('SiGitHubIcon');
  await expect(page.locator('pre')).toContainText('siGitHubIcon');
  await page.getByLabel('Close preview').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(
    page.getByRole('heading', { name: 'Get started' }),
  ).toBeVisible();
  await expect(page.getByRole('article').locator('pre')).toContainText(
    'SiHeartIcon',
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});

test('pages, retries and installation command', async ({ page }) => {
  await page.getByLabel('Next page').click();
  await expect(page).toHaveURL(/page=2/);
  await page.getByLabel('Previous page').click();
  await expect(page.locator('.tile').first()).toHaveAccessibleName(
    'house · Lucide',
  );
  await page.route('**/catalog/index.json', (route) => route.abort(), {
    times: 1,
  });
  await page.reload();
  await page.getByRole('button', { name: 'Try again' }).click();
  await page.locator('.tile').first().click();
  await expect(page.getByRole('dialog').locator('.install code')).toHaveText(
    'npm install @semantic-icons/lucide-icons',
  );
});

async function prepareClipboard(page: Page, browserName: string) {
  if (browserName === 'chromium') {
    await page
      .context()
      .grantPermissions(['clipboard-write', 'clipboard-read']);
  } else {
    // Firefox and WebKit cannot grant these clipboard permissions in Playwright.
    await page.evaluate(() => {
      let text = '';
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: async (value: string) => {
            text = value;
          },
          readText: async () => text,
        },
      });
    });
  }
}

test('copied Angular code and shared links preserve the chosen appearance', async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.locator('.tile').first().click();
  await page.getByLabel('Preview size').press('End');
  await page.getByLabel('Preview color').fill('#845acf');
  await page.getByLabel('Stroke width').press('End');
  const dialog = page.getByRole('dialog');
  const copy = async (label: string) => {
    const button = dialog.getByRole('button', { name: label });
    await button.click();
    await expect(button).toContainText('Copied');
    return page.evaluate(() => navigator.clipboard.readText());
  };
  const code = await copy('Copy code');
  expect(code).toContain('SiHouseIcon');
  expect(code).toContain('#845acf');
  const link = await copy('Copy link');
  await page.goto(link);
  await expect(dialog.locator('pre')).toHaveText(code);
});
