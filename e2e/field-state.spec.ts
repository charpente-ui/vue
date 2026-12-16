import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

// The slot props and the exposed refs are the two ways an app reads the field
// state; both must carry the browser's own message.
test('the slot and the exposed refs carry the invalid state and the browser message', async ({ page }) => {
    const card = page.getByTestId('sc-field');
    const input = card.getByRole('textbox', { name: 'Slot-driven' });

    await expect(card.getByTestId('slot-state')).toHaveText('false /');
    await expect(card.getByTestId('field-exposed')).toHaveText('false /');

    await card.getByRole('button', { name: 'Check the slot' }).click();

    const message = await input.evaluate((element: HTMLInputElement) => element.validationMessage);

    expect(message.length).toBeGreaterThan(0);
    await expect(card.getByTestId('slot-state')).toHaveText(`true / ${message}`);
    await expect(card.getByTestId('field-exposed')).toHaveText(`true / ${message}`);
});

// A field also hosts widgets that are not form controls: their input events
// cross the field too, and must neither throw nor touch the field state.
test('a contenteditable widget inside a rejected field breaks nothing', async ({ page }) => {
    const errors: string[] = [];

    page.on('pageerror', (error) => errors.push(error.message));

    const card = page.getByTestId('sc-field');
    const editor = card.getByRole('textbox', { name: 'Rich text' });

    await card.getByRole('button', { name: 'Check the slot' }).click();
    await expect(card.getByTestId('slot-state')).toHaveText(/^true \/ ./);

    await editor.click();
    await page.keyboard.type('rich');

    await expect(editor).toHaveText('rich');
    await expect(card.getByTestId('slot-state')).toHaveText(/^true \/ ./);
    expect(errors).toEqual([]);
});
