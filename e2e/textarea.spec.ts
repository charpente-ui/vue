import { test, expect } from '@playwright/test';

test('the primitive textarea is labelled by its field and updates the model', async ({ page }) => {
    await page.goto('/');

    const textarea = page.getByRole('textbox', { name: 'Message' });
    const card = page.locator('section.card', { has: textarea });

    await card.getByText('Message', { exact: true }).click();
    await expect(textarea).toBeFocused();

    await page.keyboard.type('first line');
    await page.keyboard.press('Enter');
    await page.keyboard.type('second line');

    await expect(textarea).toHaveValue('first line\nsecond line');
    await expect(card.locator('p.value code')).toHaveText(/first line\s+second line/);
});

test.describe('scenarios', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.getByRole('button', { name: 'Scenarios' }).click();
    });

    test('the trim modifier trims the model, then the field once left', async ({ page }) => {
        const card = page.getByTestId('sc-textarea');
        const textarea = card.getByLabel('Trimmed note');

        await textarea.fill('  padded note  ');

        await expect(card.getByTestId('note-trim')).toHaveText('[padded note]');
        await expect(textarea).toHaveValue('  padded note  ');

        await textarea.blur();

        await expect(textarea).toHaveValue('padded note');
    });

    test('the lazy modifier holds the model back until the field is left', async ({ page }) => {
        const card = page.getByTestId('sc-textarea');
        const textarea = card.getByLabel('Lazy note');

        await textarea.pressSequentially('later');

        await expect(card.getByTestId('note-lazy')).toHaveText('');

        await textarea.blur();

        await expect(card.getByTestId('note-lazy')).toHaveText('later');
    });

    test('the number modifier turns a typed value into a number', async ({ page }) => {
        const card = page.getByTestId('sc-textarea');

        await card.getByLabel('Numeric note').fill('42');

        await expect(card.getByTestId('note-number')).toHaveText('42 (number)');
    });

    test('an empty required textarea blocks the submission and is focused', async ({ page }) => {
        const card = page.getByTestId('sc-textarea');
        const textarea = card.getByLabel('Required note');

        await card.getByRole('button', { name: 'Send the note' }).click();

        await expect(textarea).toBeFocused();
        await expect(textarea).toHaveAttribute('aria-invalid', 'true');
        expect(await textarea.evaluate((element: HTMLTextAreaElement) => element.validity.valueMissing)).toBe(true);
        await expect(card.getByTestId('note-sent')).toHaveText('false');
    });

    test('a rule on a textarea blocks, shows its message and clears once satisfied', async ({ page }) => {
        const card = page.getByTestId('sc-textarea');
        const textarea = card.getByLabel('Required note');
        const hint = card.locator('p[aria-live="polite"]');
        const submit = card.getByRole('button', { name: 'Send the note' });

        await textarea.fill('buy spam now');
        await submit.click();

        await expect(textarea).toHaveAttribute('aria-invalid', 'true');
        await expect(hint).toHaveText('No spam, please.');
        await expect(card.getByTestId('note-sent')).toHaveText('false');

        await textarea.fill('hello');

        await expect(textarea).toHaveValue('hello');
        await expect(textarea).not.toHaveAttribute('aria-invalid', 'true');
        await expect(hint).toHaveText('Anything but spam.');

        await submit.click();

        await expect(card.getByTestId('note-sent')).toHaveText('true');
    });
});
