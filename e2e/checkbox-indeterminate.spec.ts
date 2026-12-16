import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

test('a click clears v-model:indeterminate along with the mixed state', async ({ page }) => {
    const card = page.getByTestId('sc-indeterminate-model');
    const box = card.getByRole('checkbox', { name: 'Mixed box' });
    const value = card.locator('p.value code');

    await expect(box).toHaveJSProperty('indeterminate', true);
    await expect(value).toHaveText('true');

    await box.click();

    await expect(box).toHaveJSProperty('indeterminate', false);
    await expect(value).toHaveText('false');

    await card.getByRole('button', { name: 'Mix again' }).click();

    await expect(box).toHaveJSProperty('indeterminate', true);
    await expect(value).toHaveText('true');
});
