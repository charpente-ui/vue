// Each test mounts its own small wrapper component.
/* eslint-disable vue/one-component-per-file */
import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { defineComponent, h, nextTick, ref } from 'vue';
import BaseCheckbox from '../BaseCheckbox.vue';
import BaseField from '../BaseField.vue';
import BaseSelect from '../BaseSelect.vue';

// A browser dispatches `input` and `change` separately, with a microtask
// checkpoint in between: a re-render queued by the first runs before the second.
async function pickLikeABrowser(element: HTMLElement) {
    element.dispatchEvent(new Event('input', { bubbles: true }));
    await nextTick();
    element.dispatchEvent(new Event('change', { bubbles: true }));
    await nextTick();
}

describe('change-driven controls after a rejection', () => {
    it('keeps the first option picked in a rejected select', async () => {
        const model = ref('');
        const wrapper = mount(defineComponent({
            setup: () => () => h(BaseField, null, () => h(BaseSelect, {
                'modelValue': model.value,
                'onUpdate:modelValue': (value: string) => {
                    model.value = value;
                },
                'required': true,
                'options': [
                    {
                        value: '',
                        label: 'Choose'
                    },
                    {
                        value: 'apple',
                        label: 'Apple'
                    }
                ]
            }))
        }), { attachTo: document.body });
        const select = wrapper.find('select').element;

        select.checkValidity();
        await nextTick();
        expect(select.getAttribute('aria-invalid')).toBe('true');

        select.value = 'apple';
        await pickLikeABrowser(select);

        expect(model.value).toBe('apple');
        expect(select.value).toBe('apple');
        expect(select.hasAttribute('aria-invalid')).toBe(false);

        wrapper.unmount();
    });

    it('keeps the first box checked in a rejected array checkbox', async () => {
        const model = ref<string[]>([]);
        const wrapper = mount(defineComponent({
            setup: () => () => h(BaseField, null, () => h(BaseCheckbox, {
                'modelValue': model.value,
                'onUpdate:modelValue': (value: string[]) => {
                    model.value = value;
                },
                'value': 'a',
                'required': true
            }))
        }), { attachTo: document.body });
        const box = wrapper.find('input').element;

        box.checkValidity();
        await nextTick();
        expect(box.getAttribute('aria-invalid')).toBe('true');

        box.checked = true;
        await pickLikeABrowser(box);

        expect(model.value).toEqual([
            'a'
        ]);

        expect(box.checked).toBe(true);
        expect(box.hasAttribute('aria-invalid')).toBe(false);

        wrapper.unmount();
    });
});
