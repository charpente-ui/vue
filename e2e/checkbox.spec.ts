import { test, expect } from '@playwright/test';

test.describe('primitives', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('a standalone checkbox binds a boolean and toggles with Space', async ({ page }) => {
        const checkbox = page.getByRole('checkbox', { name: 'Single checkbox' });
        const value = page.locator('section.card', { has: checkbox }).locator('p.value code');

        await expect(value).toHaveText('false');

        await checkbox.focus();
        await page.keyboard.press('Space');

        await expect(checkbox).toBeChecked();
        await expect(value).toHaveText('true');

        await page.keyboard.press('Space');

        await expect(checkbox).not.toBeChecked();
        await expect(value).toHaveText('false');
    });

    test('a group collects the checked values into its array model, in click order', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Options' }).filter({ has: page.getByRole('checkbox') });
        const value = page.locator('section.card', { has: group }).locator('p.value code');

        await group.getByRole('checkbox', { name: 'Option C' }).check();
        await group.getByRole('checkbox', { name: 'Option A' }).check();

        await expect(value).toHaveText(/\[\s*"c",\s*"a"\s*\]/);

        await group.getByRole('checkbox', { name: 'Option C' }).uncheck();

        await expect(value).toHaveText(/\[\s*"a"\s*\]/);
    });

    // A shared name buys checkboxes nothing natively, so none is invented.
    test('a group without a name emits no name on its checkboxes', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Options' }).filter({ has: page.getByRole('checkbox') });
        const boxes = group.getByRole('checkbox');

        await expect(boxes).toHaveCount(3);

        for (const box of await boxes.all()) {
            await expect(box).not.toHaveAttribute('name', /.*/);
        }
    });

    test('the items of a group get distinct ids and labels of their own', async ({ page }) => {
        const group = page.getByRole('group', { name: 'Options' }).filter({ has: page.getByRole('checkbox') });
        const ids = await group.getByRole('checkbox').evaluateAll((boxes) => boxes.map((box) => box.id));

        expect(new Set(ids).size).toBe(3);

        for (const id of ids) {
            expect(id).toMatch(/^cui-/);
        }

        await group.getByText('Option B', { exact: true }).click();

        await expect(group.getByRole('checkbox', { name: 'Option B' })).toBeChecked();
    });
});

test.describe('scenarios', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.getByRole('button', { name: 'Scenarios' }).click();
    });

    test('role="switch" passes through and the switch toggles its boolean', async ({ page }) => {
        const card = page.getByTestId('sc-checkbox');
        const toggle = card.getByRole('switch', { name: 'Notifications' });

        await expect(toggle).toHaveAttribute('type', 'checkbox');

        await toggle.click();

        await expect(toggle).toBeChecked();
        await expect(card.getByTestId('switch-value')).toHaveText('true');
    });

    test('standalone checkboxes sharing an array model add and remove their value', async ({ page }) => {
        const card = page.getByTestId('sc-checkbox');
        const list = card.getByTestId('standalone-list');

        await card.getByRole('checkbox', { name: 'Standalone y' }).check();
        await card.getByRole('checkbox', { name: 'Standalone x' }).check();

        await expect(list).toHaveText(/\[\s*"y",\s*"x"\s*\]/);

        await card.getByRole('checkbox', { name: 'Standalone y' }).uncheck();

        await expect(list).toHaveText(/\[\s*"x"\s*\]/);
    });
});
