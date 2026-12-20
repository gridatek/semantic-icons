import { expect, test } from '@playwright/test';

test('opens and closes icon details in the showcase', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'SVG Icon Library Showcase' }),
  ).toBeVisible();

  // Heroicons provides multiple sizes and styles with the same name.
  await page.getByRole('button', { name: 'academic-cap' }).first().click();
  const details = page.getByRole('dialog', { name: 'Icon Details' });
  await expect(
    details.getByText('academic-cap', { exact: true }),
  ).toBeVisible();
  await details.getByRole('button', { name: 'Close' }).click();
  await expect(details).toBeHidden();
});
