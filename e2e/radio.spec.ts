import { test, expect } from '@playwright/test';

test.describe('primitives', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('an explicit group name reaches every radio', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Options' }).filter({ has: page.getByRole('radio') });

        for (const radio of await group.getByRole('radio').all()) {
            await expect(radio).toHaveAttribute('name', 'radio-group');
        }
    });

    test('standalone radios share the name they are given and a single value', async ({ page }) => {
        const card = page.locator('section.card').filter({ has: page.locator('h2', { hasText: /^CRadio$/ }) });
        const value = card.locator('p.value code');

        for (const radio of await card.getByRole('radio').all()) {
            await expect(radio).toHaveAttribute('name', 'standalone-group');
        }

        await card.getByRole('radio', { name: 'Option B' }).check();
        await expect(value).toHaveText('b');

        await card.getByRole('radio', { name: 'Option C' }).check();
        await expect(value).toHaveText('c');
        await expect(card.getByRole('radio', { name: 'Option B' })).not.toBeChecked();
    });
});

test.describe('scenarios', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.getByRole('button', { name: 'Scenarios' }).click();
    });

    // Without a shared name the browser treats each radio as its own group:
    // no mutual exclusion, no arrow keys. The group generates one.
    test('a group without a name generates one shared by every radio', async ({ page }) => {
        const radios = page.getByRole('group', { name: 'Size',
            exact: true }).getByRole('radio');
        const names = await radios.evaluateAll((items) => items.map((item) => (item as HTMLInputElement).name));

        expect(names).toHaveLength(3);
        expect(new Set(names).size).toBe(1);
        expect(names[0]).toMatch(/^cui-/);
    });

    // Whether the arrows wrap past the last radio is the engine's call (WebKit
    // stops there), so only the moves inside the group are asserted.
    test('Tab lands on the checked radio and the arrow keys move the selection', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Size',
            exact: true });
        const value = page.getByTestId('size-value');

        await page.getByRole('button', { name: 'Before the sizes' }).focus();
        await page.keyboard.press('Tab');

        await expect(group.getByRole('radio', { name: 'Size M' })).toBeFocused();

        await page.keyboard.press('ArrowDown');

        await expect(group.getByRole('radio', { name: 'Size L' })).toBeChecked();
        await expect(value).toHaveText('l');

        await page.keyboard.press('ArrowUp');
        await page.keyboard.press('ArrowUp');

        await expect(group.getByRole('radio', { name: 'Size S' })).toBeChecked();
        await expect(group.getByRole('radio', { name: 'Size M' })).not.toBeChecked();
        await expect(value).toHaveText('s');
    });

    // The rule sits on one item but reads the group's model, so picking another
    // item re-runs it.
    test('a rule on one item rejects a selection of another, then clears', async ({ page }) => {
        const card = page.getByTestId('sc-radio');
        const group = card.getByRole('group', { name: 'Seat' });
        const hint = group.locator('p');
        const book = card.getByRole('button', { name: 'Book the seat' });

        await group.getByRole('radio', { name: 'Middle' }).check();
        await book.click();

        await expect(card.getByTestId('seat-booked')).toHaveText('false');
        await expect(group).toHaveAttribute('aria-invalid', 'true');
        await expect(hint).toHaveText('The middle seats are taken.');

        await group.getByRole('radio', { name: 'Window' }).check();

        await expect(group).not.toHaveAttribute('aria-invalid', 'true');
        await expect(hint).toHaveText('Choose a seat, then submit.');

        await book.click();

        await expect(card.getByTestId('seat-booked')).toHaveText('true');
    });

    test('a wrapping label names its radio inside a group', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Seat' });

        await group.getByText('Window').click();

        await expect(group.getByRole('radio', { name: 'Window' })).toBeChecked();
    });

    test('disabled on the group disables every radio', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Disabled sizes' });

        await expect(group.getByRole('radio', { name: 'Locked S' })).toBeDisabled();
        await expect(group.getByRole('radio', { name: 'Locked S' })).toBeChecked();
        await expect(group.getByRole('radio', { name: 'Locked M' })).toBeDisabled();
    });

    test('a disabled item is skipped by the arrow keys', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Partly disabled sizes' });

        await expect(group.getByRole('radio', { name: 'Sold-out M' })).toBeDisabled();

        await group.getByRole('radio', { name: 'Open S' }).focus();
        await page.keyboard.press('ArrowDown');

        await expect(group.getByRole('radio', { name: 'Open L' })).toBeChecked();
        await expect(page.getByTestId('partly-size-value')).toHaveText('l');
    });

    // Compared by reference, like Vue's own v-model on a radio.
    test('a standalone radio binds an object value', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Object plans' });
        const value = page.getByTestId('plan-value');

        await expect(value).toHaveText('none');

        await group.getByRole('radio', { name: 'Team' }).check();
        await expect(value).toHaveText('2');

        await group.getByRole('radio', { name: 'Basic' }).check();
        await expect(value).toHaveText('1');
        await expect(group.getByRole('radio', { name: 'Team' })).not.toBeChecked();
    });
});
