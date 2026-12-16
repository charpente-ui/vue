import { test, expect } from '@playwright/test';

test('a single select updates its model', async ({ page }) => {
    await page.goto('/');

    const select = page.getByLabel('Pick one');

    await select.selectOption('b');

    await expect(page.getByText('Single:', { exact: false })).toContainText('b');
    await expect(select).toHaveValue('b');
});

test.describe('scenarios', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.getByRole('button', { name: 'Scenarios' }).click();
    });

    test('a required select blocks on the placeholder and is focused', async ({ page }) => {
        const card = page.getByTestId('sc-select');
        const select = card.getByLabel('Destination');

        await card.getByRole('button', { name: 'Ship' }).click();

        await expect(select).toBeFocused();
        await expect(select).toHaveAttribute('aria-invalid', 'true');
        expect(await select.evaluate((element: HTMLSelectElement) => element.validity.valueMissing)).toBe(true);
        await expect(card.getByTestId('country-saved')).toHaveText('false');
    });

    test('a rule on a select blocks, shows its message and clears once satisfied', async ({ page }) => {
        const card = page.getByTestId('sc-select');
        const select = card.getByLabel('Destination');
        const hint = card.locator('p[aria-live="polite"]');
        const ship = card.getByRole('button', { name: 'Ship' });

        await select.selectOption('mars');
        await ship.click();

        await expect(select).toHaveAttribute('aria-invalid', 'true');
        await expect(hint).toHaveText('Mars is not served yet.');

        await select.selectOption('fr');

        await expect(select).toHaveValue('fr');
        await expect(select).not.toHaveAttribute('aria-invalid', 'true');
        await expect(hint).toHaveText('Where to ship.');

        await ship.click();

        await expect(card.getByTestId('country-saved')).toHaveText('true');
    });

    // Options are keyed by value, not index: reordering moves the nodes
    // instead of rewriting their values under the current selection.
    test('reordering or filtering the options keeps the selection', async ({ page }) => {
        const card = page.getByTestId('sc-select');
        const select = card.getByLabel('Reordered fruit');

        await expect(select).toHaveValue('banana');

        await card.getByRole('button', { name: 'Reverse the options' }).click();

        await expect(select.locator('option')).toHaveText([
            'cherry',
            'banana',
            'apple'
        ]);

        await expect(select).toHaveValue('banana');
        await expect(card.getByTestId('reorder-value')).toHaveText('banana');

        await card.getByRole('button', { name: 'Drop the apple' }).click();

        await expect(select.locator('option')).toHaveCount(2);
        await expect(select).toHaveValue('banana');
    });

    test('a model the app changes selects the matching option', async ({ page }) => {
        const card = page.getByTestId('sc-select');

        await card.getByRole('button', { name: 'Pick cherry by code' }).click();

        await expect(card.getByLabel('Reordered fruit')).toHaveValue('cherry');
    });

    test('a multiple select with no v-model at all still selects several options', async ({ page }) => {
        const warnings: string[] = [];

        page.on('console', (message) => {
            if (message.type() === 'warning') {
                warnings.push(message.text());
            }
        });

        const select = page.getByTestId('sc-select').getByLabel('Unbound multiple');

        await select.selectOption([
            'red',
            'blue'
        ]);

        const selected = await select.evaluate((element: HTMLSelectElement) => {
            return Array.from(element.selectedOptions, (option) => option.value);
        });

        expect(selected).toEqual([
            'red',
            'blue'
        ]);

        expect(warnings.filter((text) => text.includes('Vue warn'))).toEqual([]);
    });
});
