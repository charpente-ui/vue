import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';

// Every live demo of the documentation, mounted against the source. A demo that
// breaks, warns, or renders a control nobody can name fails here instead of on
// the published site.
const demos = import.meta.glob<{ default: Component }>('../*.vue', { eager: true });

describe('documentation demos', () => {
    let warn: ReturnType<typeof vi.spyOn>;
    let error: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
        warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        error = vi.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(() => {
        vi.restoreAllMocks();
        document.body.innerHTML = '';
    });

    it('finds the demos', () => {
        expect(Object.keys(demos).length).toBeGreaterThan(0);
    });

    it.each(Object.entries(demos))('%s mounts without a warning and names every control', (_, demo) => {
        const wrapper = mount(demo.default, { attachTo: document.body });

        expect(wrapper.html()).not.toBe('');
        expect(warn).not.toHaveBeenCalled();
        expect(error).not.toHaveBeenCalled();

        const controls = wrapper.element.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
            'input:not([type="hidden"]), select, textarea'
        );

        for (const control of controls) {
            const named = (control.labels?.length ?? 0) > 0
                || control.hasAttribute('aria-label')
                || control.hasAttribute('aria-labelledby');

            expect(named, `${ control.outerHTML } has no accessible name`).toBe(true);
        }

        wrapper.unmount();
    });
});
