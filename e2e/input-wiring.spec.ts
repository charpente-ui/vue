import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

// The id names the label/control pairing; the wrapper would otherwise carry
// the same id as the control — invalid HTML.
test('an id on CField names the pairing, not the wrapper', async ({ page }) => {
    const field = page.getByTestId('explicit-field');
    const input = field.getByRole('textbox', { name: 'Field with an explicit id' });

    await expect(input).toHaveAttribute('id', 'sc-explicit-field');
    await expect(field.locator('label')).toHaveAttribute('for', 'sc-explicit-field');
    await expect(field).not.toHaveAttribute('id', /.*/);
    await expect(page.locator('#sc-explicit-field')).toHaveCount(1);
});

test('an id on the control wins over the field id', async ({ page }) => {
    const card = page.getByTestId('sc-input');
    const input = card.getByRole('textbox', { name: 'Control with its own id' });

    await expect(input).toHaveAttribute('id', 'sc-own-id');

    await card.getByText('Control with its own id', { exact: true }).click();

    await expect(input).toBeFocused();
});

test('an aria-describedby on the control wins over the field texts', async ({ page }) => {
    const input = page.getByTestId('sc-input').getByRole('textbox', { name: 'Own description' });

    await expect(input).toHaveAttribute('aria-describedby', 'sc-external-hint');
    await expect(input).toHaveAccessibleDescription('External hint.');
});

test('an explicit aria-invalid wins, an undefined one falls back to the field', async ({ page }) => {
    const card = page.getByTestId('sc-input');
    const forced = card.getByRole('textbox', { name: 'Forced valid' });
    const conditional = card.getByRole('textbox', { name: 'Conditional flag' });

    await expect(forced).toHaveAttribute('aria-invalid', 'false');
    await expect(conditional).not.toHaveAttribute('aria-invalid', /.*/);

    await card.getByRole('button', { name: 'Check precedence' }).click();

    // Both are empty and required, so both fields are invalid.
    await expect(forced).toBeFocused();
    await expect(forced).toHaveAttribute('aria-invalid', 'false');
    await expect(conditional).toHaveAttribute('aria-invalid', 'true');
});

test('the exposed el reaches the native input', async ({ page }) => {
    const card = page.getByTestId('sc-input');

    await card.getByRole('button', { name: 'Focus through the ref' }).click();

    await expect(card.getByRole('textbox', { name: 'Focus target' })).toBeFocused();
});
