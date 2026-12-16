import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

// The accident CButton exists to prevent: inside a form, a native button with
// no type is a submit button.
test('a CButton without a type does not submit its form', async ({ page }) => {
    const card = page.getByTestId('sc-button');

    await card.getByRole('button', { name: 'Plain button' }).click();

    await expect(card.getByTestId('button-clicks')).toHaveText('1');
    await expect(card.getByTestId('button-submits')).toHaveText('0');
});

test('an explicit type wins over the default', async ({ page }) => {
    const card = page.getByTestId('sc-button');
    const submit = card.getByRole('button', { name: 'Explicit submit' });
    const reset = card.getByRole('button', { name: 'Explicit reset' });
    const input = card.getByLabel('Cleared by reset');

    await expect(submit).toHaveAttribute('type', 'submit');
    await expect(reset).toHaveAttribute('type', 'reset');

    await submit.click();

    await expect(card.getByTestId('button-submits')).toHaveText('1');

    // CForm prevents the navigation: the page and its state survive the submit.
    await expect(page).not.toHaveURL(/\?/);

    await input.fill('to be wiped');
    await reset.click();

    await expect(input).toHaveValue('');
});

test('a CButton is activated from the keyboard with Enter and Space', async ({ page }) => {
    const card = page.getByTestId('sc-button');
    const button = card.getByRole('button', { name: 'Plain button' });

    await button.focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');

    await expect(card.getByTestId('button-clicks')).toHaveText('2');
    await expect(card.getByTestId('button-submits')).toHaveText('0');
});

// Only a real <button> gets the default: on anything else `type` means
// something else (a MIME type on <a>) or nothing at all.
test('CButton rendered as a component gets no type and exposes the element it renders', async ({ page }) => {
    const card = page.getByTestId('sc-button');
    const link = card.getByRole('link', { name: 'Component link' });

    await expect(link).toHaveAttribute('href', '#component-link');
    await expect(link).not.toHaveAttribute('type', /.*/);
    await expect(card.getByTestId('component-button-tag')).toHaveText('a');
});

test('CButton rendered as another tag gets no type', async ({ page }) => {
    const span = page.getByTestId('span-button');

    expect(await span.evaluate((element) => element.tagName)).toBe('SPAN');
    await expect(span).not.toHaveAttribute('type', /.*/);
});
