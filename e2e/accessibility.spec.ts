import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';

// The library ships no CSS, so anything a stylesheet decides is out of its
// reach by construction: contrast is the playground's own palette, and a
// scrollable code block is the playground's own layout. Both fire on the
// chrome around the components, never on the markup Charpente renders — see
// the Accessibility guide, "Colour and contrast. Entirely yours."
//
// What is left is exactly what the library is responsible for: element roles,
// names, and the ARIA wiring between a label, a control and its hints.
const scan = (page: Page) => {
    return new AxeBuilder({ page })
        .withTags([
            'wcag2a',
            'wcag2aa',
            'wcag21a',
            'wcag21aa'
        ])
        .disableRules([
            'color-contrast',
            'scrollable-region-focusable'
        ])
        .analyze();
};

test.beforeEach(async ({ page }) => {
    await page.goto('/');
});

test('the primitives have no accessibility violation', async ({ page }) => {
    const { violations } = await scan(page);

    expect(violations).toEqual([]);
});

test('the compositions have no accessibility violation', async ({ page }) => {
    await page.getByRole('button', { name: 'Composition' }).click();

    const { violations } = await scan(page);

    expect(violations).toEqual([]);
});

// The state worth scanning most: this is where the library adds aria-invalid,
// swaps the hint for a validation message and keeps it in a polite
// aria-live region. A violation here would mean the error is announced wrong — the
// one thing the wiring exists to get right.
test('a rejected form has no accessibility violation', async ({ page }) => {
    await page.getByRole('button', { name: 'Composition' }).click();
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.locator('[aria-invalid="true"]').first()).toBeVisible();
    await expect(page.locator('[aria-live="polite"]').first()).toBeVisible();
    await expect(page.locator('[role="alert"]')).toHaveCount(0);

    const { violations } = await scan(page);

    expect(violations).toEqual([]);
});

test('the scenarios have no accessibility violation', async ({ page }) => {
    await page.getByRole('button', { name: 'Scenarios' }).click();

    const { violations } = await scan(page);

    expect(violations).toEqual([]);
});

// Every self-wired group, standalone field and native control of the
// scenarios, rejected at once: the error wiring of each must hold.
test('the rejected scenarios have no accessibility violation', async ({ page }) => {
    await page.getByRole('button', { name: 'Scenarios' }).click();

    for (const name of [
        'Check precedence',
        'Send the note',
        'Save the perks',
        'Book the seat',
        'Ship',
        'Upload the avatar',
        'Send the entry',
        'Check the slot'
    ]) {
        await page.getByRole('button', { name,
            exact: true }).click();
    }

    await expect(page.locator('[aria-invalid="true"]')).not.toHaveCount(0);

    const { violations } = await scan(page);

    expect(violations).toEqual([]);
});

test('the rejected self-wired groups have no accessibility violation', async ({ page }) => {
    await page.getByRole('button', { name: 'Composition' }).click();
    await page.getByRole('button', { name: 'Validate the plan' }).click();
    await page.getByRole('button', { name: 'Validate the tags' }).click();

    await expect(page.locator('fieldset[aria-invalid="true"]')).toHaveCount(2);

    const { violations } = await scan(page);

    expect(violations).toEqual([]);
});
