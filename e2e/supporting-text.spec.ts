import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Scenarios' }).click();
});

// A plain hint must not become a live region: only `validation` swaps its text.
test('a standalone hint gets a namespaced id and no live region', async ({ page }) => {
    const text = page.getByTestId('standalone-text');

    expect(await text.evaluate((element) => element.tagName)).toBe('P');
    await expect(text).toHaveAttribute('id', /^cui-/);
    await expect(text).not.toHaveAttribute('aria-live', /.*/);
});

test('a validation text outside any field shows its slot as a polite live region', async ({ page }) => {
    const text = page.getByTestId('lone-validation-text');

    await expect(text).toHaveText('Lone validation text.');
    await expect(text).toHaveAttribute('aria-live', 'polite');
});

test('an explicit id and an explicit aria-live win', async ({ page }) => {
    const card = page.getByTestId('sc-text');
    const input = card.getByRole('textbox', { name: 'Described control' });

    await expect(card.locator('#sc-own-text-id')).toHaveText('Own id hint.');
    await expect(card.getByTestId('assertive-text')).toHaveAttribute('aria-live', 'assertive');

    const describedBy = (await input.getAttribute('aria-describedby'))?.split(' ') ?? [];

    expect(describedBy[0]).toBe('sc-own-text-id');
    expect(describedBy).toContain(await card.getByTestId('assertive-text').getAttribute('id'));
    expect(describedBy).toHaveLength(3);
});

// A text that unmounts must take its id out of aria-describedby, or the
// control points at nothing.
test('an unmounted text leaves aria-describedby, and comes back in place', async ({ page }) => {
    const card = page.getByTestId('sc-text');
    const input = card.getByRole('textbox', { name: 'Described control' });
    const extra = card.getByTestId('extra-hint');
    const extraId = (await extra.getAttribute('id')) as string;

    expect((await input.getAttribute('aria-describedby'))?.split(' ')).toContain(extraId);

    await card.getByRole('button', { name: 'Toggle the removable hint' }).click();

    await expect(extra).toHaveCount(0);
    await expect(input).toHaveAttribute('aria-describedby', /^\S+ \S+$/);
    expect((await input.getAttribute('aria-describedby'))?.split(' ')).not.toContain(extraId);

    await card.getByRole('button', { name: 'Toggle the removable hint' }).click();

    const ids = (await input.getAttribute('aria-describedby'))?.split(' ') ?? [];

    expect(ids).toHaveLength(3);
    expect(ids[2]).toBe(await extra.getAttribute('id'));
});

test('removing the only text removes aria-describedby altogether', async ({ page }) => {
    const card = page.getByTestId('sc-text');
    const input = card.getByRole('textbox', { name: 'Single hint control' });

    await expect(input).toHaveAccessibleDescription('Only hint.');

    await card.getByRole('button', { name: 'Toggle the only hint' }).click();

    await expect(input).not.toHaveAttribute('aria-describedby', /.*/);

    await card.getByRole('button', { name: 'Toggle the only hint' }).click();

    await expect(input).toHaveAccessibleDescription('Only hint.');
});

test('CSupportingText exposes the element it renders', async ({ page }) => {
    await expect(page.getByTestId('text-tag')).toHaveText('span');
});
