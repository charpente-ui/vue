import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

const textFile = (name: string, content: string) => ({
    name,
    mimeType: 'text/plain',
    buffer: Buffer.from(content)
});

test('a multiple file input hands every picked file to the model', async ({ page }) => {
    const card = page.getByTestId('sc-file');
    const input = card.getByLabel('Attachments');

    await expect(input).toHaveAttribute('multiple', '');
    await expect(input).toHaveAttribute('accept', '.txt');

    await input.setInputFiles([
        textFile('one.txt', 'a'),
        textFile('two.txt', 'b')
    ]);

    await expect(card.getByTestId('files-value')).toHaveText('one.txt, two.txt');
});

test('a required file input blocks an empty submission', async ({ page }) => {
    const card = page.getByTestId('sc-file');
    const input = card.getByLabel('Avatar');

    await card.getByRole('button', { name: 'Upload the avatar' }).click();

    await expect(input).toBeFocused();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(card.getByTestId('avatar-saved')).toHaveText('false');
});

test('a rule on a file input rejects a file, then accepts another', async ({ page }) => {
    const card = page.getByTestId('sc-file');
    const input = card.getByLabel('Avatar');
    const hint = card.locator('p[aria-live="polite"]');
    const upload = card.getByRole('button', { name: 'Upload the avatar' });

    await input.setInputFiles(textFile('large.txt', 'far more than ten bytes'));
    await upload.click();

    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(hint).toHaveText('Ten bytes at most.');
    await expect(card.getByTestId('avatar-saved')).toHaveText('false');

    await input.setInputFiles(textFile('tiny.txt', 'hi'));

    await expect(input).not.toHaveAttribute('aria-invalid', 'true');
    await expect(hint).toHaveText('A tiny file.');

    await upload.click();

    await expect(card.getByTestId('avatar-saved')).toHaveText('true');
});
