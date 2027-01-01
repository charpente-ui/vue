import { test, expect } from '@playwright/test';

// The playground runs in development, where the warnings are live, and uses
// every group the way the docs do. None of it may trip one: a warning that
// fires on correct markup teaches apps to ignore the ones that matter.
test('the playground trips no development warning', async ({ page }) => {
    const warnings: string[] = [];

    page.on('console', (message) => {
        if (message.text().startsWith('[Charpente]')) {
            warnings.push(message.text());
        }
    });

    await page.goto('/');
    await page.getByRole('button', { name: 'Composition' }).click();
    await expect(page.getByRole('heading', { name: 'CForm — native validation' })).toBeVisible();

    expect(warnings).toEqual([]);
});

test('the scenarios trip no development warning until the misuse examples mount', async ({ page }) => {
    const warnings: string[] = [];

    page.on('console', (message) => {
        if (message.text().startsWith('[Charpente]')) {
            warnings.push(message.text());
        }
    });

    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
    await expect(page.getByRole('heading', { name: 'Development warnings' })).toBeVisible();

    expect(warnings).toEqual([]);

    await page.getByRole('button', { name: 'Mount the misuse examples' }).click();
    await expect(page.getByRole('group', { name: 'Unlinked label' })).toBeVisible();

    // One warning per misuse, each naming what to do instead.
    await expect.poll(() => warnings.length).toBe(4);
    expect(warnings.some((text) => text.includes('CRadio inside a CRadioGroup ignores its own v-model'))).toBe(true);
    expect(warnings.some((text) => text.includes('CCheckbox inside a CCheckboxGroup ignores its own v-model'))).toBe(true);
    expect(warnings.some((text) => text.includes('CLabel inside a CRadioGroup or CCheckboxGroup is not associated'))).toBe(true);
    expect(warnings.some((text) => text.includes('CField holds several controls with the same id'))).toBe(true);
});
