import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import { nextTick } from 'vue';
import BaseCheckbox from '../BaseCheckbox.vue';

describe('BaseCheckbox', () => {
    it('binds value to v-model', async () => {
        const wrapper = mount(BaseCheckbox, {
            props: {
                modelValue: false,
                'onUpdate:modelValue': (e: boolean | unknown[]) => wrapper.setProps({
                    modelValue: e
                })
            }
        });

        const element = wrapper.find('input');

        await element.setValue(true);

        expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([
            true
        ]);
    });

    it('generates an automatic ID via useId', () => {
        const wrapper = mount(BaseCheckbox);

        expect(wrapper.find('input').attributes('id')).toBeTruthy();
    });

    it('adds a value to the array in grouped mode', async () => {
        const wrapper = mount(BaseCheckbox, {
            props: {
                modelValue: [
                    'foo'
                ],
                value: 'bar'
            }
        });

        const element = wrapper.find('input');

        await element.setValue(true);

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toContain('bar');
    });

    it('sets indeterminate state on the input element', async () => {
        const wrapper = mount(BaseCheckbox, {
            props: {
                indeterminate: true
            }
        });

        await nextTick();

        const input = wrapper.find('input').element as HTMLInputElement;

        expect(input.indeterminate).toBe(true);
    });

    it('reacts to indeterminate prop changes', async () => {
        const wrapper = mount(BaseCheckbox, {
            props: {
                indeterminate: false
            }
        });

        const input = wrapper.find('input').element as HTMLInputElement;

        expect(input.indeterminate).toBe(false);

        await wrapper.setProps({
            indeterminate: true
        });

        expect(input.indeterminate).toBe(true);
    });

    it('clears v-model:indeterminate when the user toggles the box', async () => {
        const wrapper = mount(BaseCheckbox, {
            props: {
                'indeterminate': true,
                'onUpdate:indeterminate': (value: boolean) => wrapper.setProps({
                    indeterminate: value
                })
            }
        });
        const input = wrapper.find('input');

        await nextTick();
        // The browser clears the mixed state itself, then fires change.
        input.element.indeterminate = false;
        await input.setValue(true);

        expect(wrapper.emitted('update:indeterminate')).toEqual([
            [
                false
            ]
        ]);

        expect(input.element.indeterminate).toBe(false);
    });

    it('emits no indeterminate update for a box that was not mixed', async () => {
        const wrapper = mount(BaseCheckbox);

        await wrapper.find('input').setValue(true);

        expect(wrapper.emitted('update:indeterminate')).toBeUndefined();
    });

    it('passes native attributes through', () => {
        const wrapper = mount(BaseCheckbox, {
            attrs: {
                disabled: true,
                class: 'my-checkbox'
            }
        });

        expect(wrapper.find('input').attributes('disabled')).toBeDefined();
        expect(wrapper.find('input').classes()).toContain('my-checkbox');
    });

    it('removes a value from the array when unchecked in grouped mode', async () => {
        const wrapper = mount(BaseCheckbox, {
            props: {
                modelValue: [
                    'foo',
                    'bar'
                ],
                value: 'bar',
                'onUpdate:modelValue': (e: boolean | unknown[]) => wrapper.setProps({
                    modelValue: e
                })
            }
        });

        const element = wrapper.find('input');

        await element.setValue(false);

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toEqual([
            'foo'
        ]);
    });

    it('passes name attribute through', () => {
        const wrapper = mount(BaseCheckbox, {
            props: { value: 'foo' },
            attrs: { name: 'my-checkbox' }
        });

        expect(wrapper.find('input').attributes('name')).toBe('my-checkbox');
    });

    it('supports object value in array model', async () => {
        const optionA = { id: 1 };
        const optionB = { id: 2 };
        const wrapper = mount(BaseCheckbox, {
            props: {
                value: optionB,
                modelValue: [
                    optionA
                ],
                'onUpdate:modelValue': (e: boolean | unknown[]) => wrapper.setProps({ modelValue: e })
            }
        });

        await wrapper.find('input').setValue(true);

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toContainEqual(optionB);
    });

    it('supports boolean value in array model', async () => {
        const wrapper = mount(BaseCheckbox, {
            props: {
                value: true,
                modelValue: [],
                'onUpdate:modelValue': (e: boolean | unknown[]) => wrapper.setProps({ modelValue: e })
            }
        });

        await wrapper.find('input').setValue(true);

        expect(wrapper.emitted('update:modelValue')?.[0][0]).toContain(true);
    });

    it('overrides auto-generated ID when attrs.id is provided', () => {
        const wrapper = mount(BaseCheckbox, {
            attrs: { id: 'custom-checkbox' }
        });

        expect(wrapper.find('input').attributes('id')).toBe('custom-checkbox');
    });
});
