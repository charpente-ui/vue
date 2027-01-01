import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import BaseCheckboxGroup from '../BaseCheckboxGroup.vue';
import BaseField from '../BaseField.vue';
import BaseRadioGroup from '../BaseRadioGroup.vue';
import BaseSelect from '../BaseSelect.vue';

// Attributes that only exist after mount, as when `v-bind="obj"` is filled by a
// later response.
function mountLate(template: string) {
    return mount({
        components: {
            BaseCheckboxGroup,
            BaseField,
            BaseRadioGroup,
            BaseSelect
        },
        data: () => ({
            late: {},
            value: undefined
        }),
        template
    });
}

describe('attributes added after mount', () => {
    it.each([
        'BaseField',
        'BaseRadioGroup',
        'BaseCheckboxGroup'
    ])('reach the root element of %s', async (component) => {
        const wrapper = mountLate(`<${component} v-bind="late"/>`);

        await wrapper.setData({ late: { 'data-later': 'yes',
            class: 'later' } });

        expect(wrapper.attributes('data-later')).toBe('yes');
        expect(wrapper.classes()).toContain('later');
    });

    it('let CSelect turn multiple without binding it to a non-array', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const wrapper = mountLate('<BaseSelect v-model="value" v-bind="late" :options="[\'a\']"/>');

        await wrapper.setData({ late: { multiple: true } });

        expect(wrapper.find('select').element.multiple).toBe(true);
        expect(warn).not.toHaveBeenCalled();

        warn.mockRestore();
    });
});
