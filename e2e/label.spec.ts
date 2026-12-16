import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

test('an explicit for wins over the field id', async ({ page }) => {
    const card = page.getByTestId('sc-label');
    const label = card.getByText('Explicit for wins', { exact: true });
    const target = card.getByPlaceholder('Explicit target');

    await expect(label).toHaveAttribute('for', 'sc-label-target');
    await expect(target).toHaveAccessibleName('Explicit for wins');

    await label.click();

    await expect(target).toBeFocused();
    await expect(card.getByLabel('Field control')).not.toBeFocused();
});

// An empty string is not an id: `for=""` would label nothing.
test('an empty for falls back to the field id', async ({ page }) => {
    const card = page.getByTestId('sc-label');
    const label = card.getByText('Empty for falls back', { exact: true });
    const input = card.getByRole('textbox', { name: 'Empty for falls back' });

    await expect(input).toBeVisible();
    await expect(label).toHaveAttribute('for', (await input.getAttribute('id')) as string);
    await expect(label).toHaveAttribute('for', /^cui-/);
});

test('a label wrapping its control needs no for and still names it', async ({ page }) => {
    const card = page.getByTestId('sc-label');
    const input = card.getByPlaceholder('Wrapped control');
    const label = card.locator('label', { has: page.getByPlaceholder('Wrapped control') });

    await expect(label).not.toHaveAttribute('for', /.*/);
    await expect(input).toHaveAccessibleName('Wrapping label');

    // Outside a field, the control still gets a namespaced id of its own.
    await expect(input).toHaveAttribute('id', /^cui-/);

    await label.getByText('Wrapping label').click();

    await expect(input).toBeFocused();
});

test('CLabel exposes its label element', async ({ page }) => {
    await expect(page.getByTestId('label-tag')).toHaveText('label');
});
