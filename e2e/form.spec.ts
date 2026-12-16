import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

test('an explicit id wins over the generated one, which is namespaced', async ({ page }) => {
    await expect(page.locator('form#sc-explicit-form')).toHaveCount(1);
    await expect(page.getByTestId('native-form')).toHaveAttribute('id', /^cui-/);
});

test('validate sets novalidate, so the browser bubbles never show', async ({ page }) => {
    await expect(page.locator('form#sc-explicit-form')).toHaveAttribute('novalidate', '');
});

// The event is how the app learns a submission was refused.
test('a refused submission emits invalid-submit instead of submit', async ({ page }) => {
    const card = page.getByTestId('sc-form');
    const input = card.getByLabel('Required entry');

    await card.getByRole('button', { name: 'Send the entry' }).click();

    await expect(input).toBeFocused();
    await expect(card.getByTestId('form-refusals')).toHaveText('1');
    await expect(card.getByTestId('form-submits')).toHaveText('0');
});

test('submit is emitted only once the form is valid, and the page never navigates', async ({ page }) => {
    const card = page.getByTestId('sc-form');
    const input = card.getByLabel('Required entry');
    const url = page.url();

    await input.fill('filled');
    await card.getByRole('button', { name: 'Send the entry' }).click();

    await expect(card.getByTestId('form-submits')).toHaveText('1');
    await expect(card.getByTestId('form-refusals')).toHaveText('0');
    expect(page.url()).toBe(url);
});

test('Enter in a field submits the form implicitly', async ({ page }) => {
    const card = page.getByTestId('sc-form');
    const input = card.getByLabel('Required entry');

    await input.fill('filled');
    await input.press('Enter');

    await expect(card.getByTestId('form-submits')).toHaveText('1');
});

test('the exposed el reaches requestSubmit() and reset()', async ({ page }) => {
    const card = page.getByTestId('sc-form');
    const input = card.getByLabel('Required entry');

    await card.getByRole('button', { name: 'Submit through the ref' }).click();

    await expect(card.getByTestId('form-refusals')).toHaveText('1');
    await expect(input).toHaveAttribute('aria-invalid', 'true');

    await card.getByRole('button', { name: 'Reset through the ref' }).click();

    await expect(input).not.toHaveAttribute('aria-invalid', 'true');

    await input.fill('filled');
    await card.getByRole('button', { name: 'Submit through the ref' }).click();

    await expect(card.getByTestId('form-submits')).toHaveText('1');
});

// Without `validate` the browser keeps its own validation: it blocks the
// submission itself, so `submit` never fires.
test('without validate, native validation still blocks the submission', async ({ page }) => {
    const form = page.getByTestId('native-form');
    const input = form.getByLabel('Natively required');

    await expect(form).not.toHaveAttribute('novalidate', /.*/);

    await form.getByRole('button', { name: 'Send natively' }).click();

    await expect(input).toBeFocused();
    await expect(page.getByTestId('native-submits')).toHaveText('0');

    // The field follows the native rejection too, without `validate`.
    await expect(input).toHaveAttribute('aria-invalid', 'true');
});

test('without validate, a valid form submits without navigating', async ({ page }) => {
    const form = page.getByTestId('native-form');
    const url = page.url();

    await form.getByLabel('Natively required').fill('filled');
    await form.getByRole('button', { name: 'Send natively' }).click();

    await expect(page.getByTestId('native-submits')).toHaveText('1');
    expect(page.url()).toBe(url);
});

test('a novalidate passed by the app is kept and lets an invalid form through', async ({ page }) => {
    const form = page.getByTestId('novalidate-form');

    await expect(form).toHaveAttribute('novalidate', '');

    await form.getByRole('button', { name: 'Send unchecked' }).click();

    await expect(page.getByTestId('novalidate-submits')).toHaveText('1');
});
