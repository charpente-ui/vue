import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

test('a null model shows an empty field and comes back to it when cleared', async ({ page }) => {
    const card = page.getByTestId('sc-null-model');
    const city = card.getByRole('textbox', { name: 'City' });
    const size = card.getByRole('combobox', { name: 'Size' });
    const value = card.locator('p.value code');

    await expect(city).toHaveValue('');
    await expect(size).toHaveJSProperty('selectedIndex', -1);
    await expect(value).toHaveText('[null,null]');

    await city.fill('Lyon');
    await size.selectOption('M');
    await expect(value).toHaveText('["Lyon","M"]');

    await card.getByRole('button', { name: 'Clear to null' }).click();

    await expect(city).toHaveValue('');
    await expect(size).toHaveJSProperty('selectedIndex', -1);
    await expect(value).toHaveText('[null,null]');
});
