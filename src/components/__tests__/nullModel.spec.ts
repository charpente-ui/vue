import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { h, nextTick } from 'vue';
import BaseCheckbox from '../BaseCheckbox.vue';
import BaseCheckboxGroup from '../BaseCheckboxGroup.vue';
import BaseInput from '../BaseInput.vue';
import BaseSelect from '../BaseSelect.vue';
import BaseTextarea from '../BaseTextarea.vue';

// A form model often starts as `ref<string | null>(null)`: the control shows an
// empty field, and a rule sees `undefined`, the same "no value" as an unbound one.
describe('a null model', () => {
    it.each([
        [
            'BaseInput',
            BaseInput,
            'input'
        ],
        [
            'BaseTextarea',
            BaseTextarea,
            'textarea'
        ]
    ] as const)('shows an empty %s and hands the rule undefined', async (_, component, tag) => {
        const rule = vi.fn(() => '');
        const wrapper = mount(component, {
            props: {
                modelValue: null,
                rule
            }
        });

        await nextTick();

        expect((wrapper.find(tag).element as HTMLInputElement).value).toBe('');
        expect(rule).toHaveBeenCalledWith(undefined, wrapper.find(tag).element);
    });

    it('keeps an empty trimmed field null until the user types', async () => {
        const wrapper = mount(BaseInput, {
            props: {
                'modelValue': null,
                'modelModifiers': {
                    trim: true,
                    number: true
                },
                'onUpdate:modelValue': (value: string | number | null) => wrapper.setProps({
                    modelValue: value
                })
            }
        });
        const input = wrapper.find('input');

        await input.trigger('change');
        expect(wrapper.emitted('update:modelValue')).toBeUndefined();

        await input.setValue(' 42 ');
        expect(wrapper.props('modelValue')).toBe(42);
    });

    it('selects nothing in a select and hands the rule undefined', async () => {
        const rule = vi.fn(() => '');
        const wrapper = mount(BaseSelect, {
            props: {
                modelValue: null,
                rule,
                options: [
                    'a',
                    'b'
                ]
            }
        });
        const select = wrapper.find('select').element;

        await nextTick();

        expect(select.selectedIndex).toBe(-1);
        expect(rule).toHaveBeenCalledWith(undefined, select);
    });

    it('checks nothing in a checkbox group and starts a list on the first click', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const rule = vi.fn(() => '');
        const wrapper = mount(BaseCheckboxGroup, {
            props: {
                'modelValue': null,
                'onUpdate:modelValue': (value: (string | number)[] | null) => wrapper.setProps({
                    modelValue: value
                })
            },
            slots: {
                default: () => [
                    h(BaseCheckbox, {
                        value: 'a',
                        rule
                    }),
                    h(BaseCheckbox, { value: 'b' })
                ]
            }
        });
        const inputs = wrapper.findAll('input');

        await nextTick();

        expect(inputs.map(input => input.element.checked)).toEqual([
            false,
            false
        ]);

        expect(rule).toHaveBeenCalledWith([], inputs[0].element);
        expect(wrapper.emitted('update:modelValue')).toBeUndefined();

        await inputs[0].setValue(true);

        expect(wrapper.props('modelValue')).toEqual([
            'a'
        ]);

        expect(inputs[1].element.checked).toBe(false);
        expect(warn).not.toHaveBeenCalled();
        warn.mockRestore();
    });
});
