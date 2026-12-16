import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

test('the group name reaches every checkbox, and an item name overrides it', async ({ page }) => {
    const group = page.getByRole('group', { name: 'Perks' });

    await expect(group.getByRole('checkbox', { name: 'Gym' })).toHaveAttribute('name', 'perks');
    await expect(group.getByRole('checkbox', { name: 'Transit' })).toHaveAttribute('name', 'perks');
    await expect(group.getByRole('checkbox', { name: 'Lunch' })).toHaveAttribute('name', 'meal');
});

// A group has no validity of its own: the rule sits on one checkbox and reads
// the whole selection, and the fieldset carries the result.
test('an at-most rule rejects a selection that grows past the limit', async ({ page }) => {
    const card = page.getByTestId('sc-checkbox-group');
    const group = card.getByRole('group', { name: 'Perks' });

    for (const name of [
        'Gym',
        'Transit',
        'Lunch'
    ]) {
        await group.getByRole('checkbox', { name }).check();
    }

    await card.getByRole('button', { name: 'Save the perks' }).click();

    await expect(card.getByTestId('perks-saved')).toHaveText('false');
    await expect(group).toHaveAttribute('aria-invalid', 'true');
    await expect(group.locator('p')).toHaveText('Pick two perks at most.');
    await expect(card.getByTestId('perks-exposed')).toHaveText('true / Pick two perks at most.');
});

test('a selection within the limit is saved', async ({ page }) => {
    const card = page.getByTestId('sc-checkbox-group');
    const group = card.getByRole('group', { name: 'Perks' });

    await group.getByRole('checkbox', { name: 'Gym' }).check();
    await group.getByRole('checkbox', { name: 'Transit' }).check();
    await card.getByRole('button', { name: 'Save the perks' }).click();

    await expect(card.getByTestId('perks-saved')).toHaveText('true');
    await expect(group).not.toHaveAttribute('aria-invalid', 'true');
    await expect(card.getByTestId('perks-value')).toHaveText(/\[\s*"gym",\s*"transit"\s*\]/);
});

// Regression: with one CField per item (the documented `checkbox-group-max` layout),
// the rule used to report to the item's field only, and the group stayed flagged.
test('an at-most rule clears once an item is unchecked', async ({ page }) => {
    const card = page.getByTestId('sc-checkbox-group');
    const group = card.getByRole('group', { name: 'Perks' });

    for (const name of [
        'Gym',
        'Transit',
        'Lunch'
    ]) {
        await group.getByRole('checkbox', { name }).check();
    }

    await card.getByRole('button', { name: 'Save the perks' }).click();
    await expect(group).toHaveAttribute('aria-invalid', 'true');

    await group.getByRole('checkbox', { name: 'Lunch' }).uncheck();

    await expect(group).not.toHaveAttribute('aria-invalid', 'true');
    await expect(group.locator('p')).toHaveText('Two at most.');
    await expect(card.getByTestId('perks-exposed')).toHaveText('false /');
});

test('disabled on the group disables every checkbox and keeps the model', async ({ page }) => {
    const group = page.getByRole('group', { name: 'Disabled group' });

    await expect(group.getByRole('checkbox', { name: 'Whole a' })).toBeDisabled();
    await expect(group.getByRole('checkbox', { name: 'Whole a' })).toBeChecked();
    await expect(group.getByRole('checkbox', { name: 'Whole b' })).toBeDisabled();
});

test('disabled on an item disables that one only', async ({ page }) => {
    const card = page.getByTestId('sc-checkbox-group');
    const group = card.getByRole('group', { name: 'Disabled item' });
    const open = group.getByRole('checkbox', { name: 'Partly a' });
    const locked = group.getByRole('checkbox', { name: 'Partly b' });

    await expect(open).toBeEnabled();
    await expect(locked).toBeDisabled();

    // A click on the label of a disabled control does nothing.
    await group.getByText('Partly b', { exact: true }).click({ force: true });

    await expect(locked).not.toBeChecked();

    await open.uncheck();

    await expect(card.getByTestId('partly-value')).toHaveText('[]');
});

// The outer field describes the group as a whole: its id and description land
// on the fieldset, never on each item.
test('a CField around a whole group describes the fieldset, not the items', async ({ page }) => {
    const group = page.getByRole('group', { name: 'Wrapped group' });
    const boxes = group.getByRole('checkbox');

    await expect(group).toHaveAccessibleDescription('Hint owned by the outer field.');

    const ids = await boxes.evaluateAll((items) => items.map((item) => item.id));

    expect(new Set(ids).size).toBe(2);

    for (const box of await boxes.all()) {
        await expect(box).not.toHaveAttribute('aria-describedby', /.*/);
    }

    await expect(group.getByRole('checkbox', { name: 'Ex' })).toBeVisible();
});

test('an item wrapped in its own CField carries its own hint', async ({ page }) => {
    const group = page.getByRole('group', { name: 'Item hints' });

    await expect(group.getByRole('checkbox', { name: 'Pro' })).toHaveAccessibleDescription('Billed yearly.');
    await expect(group).not.toHaveAttribute('aria-describedby', /.*/);
});

test('a checkbox in a group toggles from the keyboard', async ({ page }) => {
    const group = page.getByRole('group', { name: 'Perks' });
    const gym = group.getByRole('checkbox', { name: 'Gym' });

    await gym.focus();
    await page.keyboard.press('Space');

    await expect(gym).toBeChecked();
    await expect(page.getByTestId('perks-value')).toHaveText(/\[\s*"gym"\s*\]/);
});
