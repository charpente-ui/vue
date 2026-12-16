import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import BaseField from '../BaseField.vue';
import BaseForm from '../BaseForm.vue';
import BaseInput from '../BaseInput.vue';
import BaseRadio from '../BaseRadio.vue';
import BaseRadioGroup from '../BaseRadioGroup.vue';

const components = {
    BaseField,
    BaseForm,
    BaseInput,
    BaseRadio,
    BaseRadioGroup
};

function mountForm(template: string) {
    return mount({
        components,
        template: `<BaseForm validate>${template}</BaseForm>`
    }, { attachTo: document.body });
}

describe('data-invalid', () => {
    it('is set on a field while its error shows, and removed once fixed', async () => {
        const wrapper = mountForm('<BaseField class="field"><BaseInput required/></BaseField>');
        const field = wrapper.find('.field');

        expect(field.attributes('data-invalid')).toBeUndefined();

        await wrapper.find('form').trigger('submit');
        expect(field.attributes('data-invalid')).toBe('');

        await wrapper.find('input').setValue('Ada');
        await nextTick();
        expect(field.attributes('data-invalid')).toBeUndefined();

        wrapper.unmount();
    });

    it('lets an explicit value win', async () => {
        const wrapper = mountForm('<BaseField class="field" data-invalid="mine"><BaseInput required/></BaseField>');

        await wrapper.find('form').trigger('submit');
        expect(wrapper.find('.field').attributes('data-invalid')).toBe('mine');

        wrapper.unmount();
    });

    it('is set on the fieldset of a group, not on the fields of its items', async () => {
        const wrapper = mountForm(`
            <BaseRadioGroup legend="Delivery">
                <BaseField class="item"><BaseRadio value="a" required/></BaseField>
                <BaseField class="item"><BaseRadio value="b" required/></BaseField>
            </BaseRadioGroup>
        `);

        expect(wrapper.find('fieldset').attributes('data-invalid')).toBeUndefined();

        await wrapper.find('form').trigger('submit');

        expect(wrapper.find('fieldset').attributes('data-invalid')).toBe('');

        for (const item of wrapper.findAll('.item')) {
            expect(item.attributes('data-invalid')).toBeUndefined();
        }

        wrapper.unmount();
    });

    it('lets an explicit value win on a group', async () => {
        const wrapper = mountForm('<BaseRadioGroup legend="Size" data-invalid="mine"><BaseRadio value="s" required/></BaseRadioGroup>');

        await wrapper.find('form').trigger('submit');
        expect(wrapper.find('fieldset').attributes('data-invalid')).toBe('mine');

        wrapper.unmount();
    });
});
