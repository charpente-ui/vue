import { flushPromises, mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import BaseField from '../BaseField.vue';
import BaseForm from '../BaseForm.vue';
import BaseLabel from '../BaseLabel.vue';
import BaseSupportingText from '../BaseSupportingText.vue';
import BaseInput from '../BaseInput.vue';
import BaseTextarea from '../BaseTextarea.vue';
import BaseSelect from '../BaseSelect.vue';
import BaseFile from '../BaseFile.vue';
import BaseCheckbox from '../BaseCheckbox.vue';
import BaseRadio from '../BaseRadio.vue';
import BaseCheckboxGroup from '../BaseCheckboxGroup.vue';
import BaseRadioGroup from '../BaseRadioGroup.vue';

// These tests mount labels that label nothing on purpose (detached, or beside a
// group): the dev warning for that is right, and covered in devWarnings.spec.ts.
beforeEach(() => {
    const warn = console.warn.bind(console);

    vi.spyOn(console, 'warn').mockImplementation((...args: unknown[]) => {
        if (!String(args[0]).startsWith('[Charpente] CLabel')) {
            warn(...args);
        }
    });
});

// For the tests whose point is a field holding two controls.
function silenceWarnings() {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
}

afterEach(() => {
    vi.restoreAllMocks();
});

describe('BaseField', () => {
    it('renders a div with slot content and attrs passthrough', () => {
        const wrapper = mount(BaseField, {
            attrs: {
                class: 'my-field'
            },
            slots: {
                default: 'Content'
            }
        });

        expect(wrapper.element.tagName).toBe('DIV');
        expect(wrapper.classes()).toContain('my-field');
        expect(wrapper.text()).toBe('Content');
    });

    it('uses an explicit id on CField for the label/input pairing instead of the wrapper', () => {
        const wrapper = mount(BaseField, {
            attrs: {
                id: 'custom-field'
            },
            slots: {
                default: [
                    BaseLabel,
                    BaseInput
                ]
            }
        });

        expect(wrapper.attributes('id')).toBeUndefined();
        expect(wrapper.find('label').attributes('for')).toBe('custom-field');
        expect(wrapper.find('input').attributes('id')).toBe('custom-field');
    });

    it('exposes invalid and message through the default scoped slot', async () => {
        const wrapper = mount({
            components: { BaseField,
                BaseInput },
            template: `
                <BaseField v-slot="{ invalid, message }">
                    <span :data-invalid="String(invalid)">{{ message }}</span>
                    <BaseInput required/>
                </BaseField>
            `
        });

        expect(wrapper.find('span').attributes('data-invalid')).toBe('false');
        expect(wrapper.find('span').text()).toBe('');

        const input = wrapper.find('input').element as HTMLInputElement;

        input.dispatchEvent(new Event('invalid'));
        await wrapper.vm.$nextTick();

        expect(wrapper.find('span').attributes('data-invalid')).toBe('true');
        expect(wrapper.find('span').text()).toBe(input.validationMessage);
    });

    it('exposes id and describedBy through the default scoped slot to wire a non-Charpente control', async () => {
        const wrapper = mount({
            components: { BaseField,
                BaseLabel,
                BaseSupportingText },
            template: `
                <BaseField v-slot="{ id, describedBy }">
                    <BaseLabel>Email</BaseLabel>
                    <input :id="id" :aria-describedby="describedBy"/>
                    <BaseSupportingText>Hint</BaseSupportingText>
                </BaseField>
            `
        });

        await nextTick();

        const input = wrapper.find('input');

        expect(input.attributes('id')).toBe(wrapper.find('label').attributes('for'));
        expect(input.attributes('aria-describedby')).toBe(wrapper.find('p').attributes('id'));
    });

    it('exposes invalid and message on the component instance for a template ref', async () => {
        const wrapper = mount({
            components: { BaseField,
                BaseInput },
            template: `
                <BaseField ref="fieldRef">
                    <BaseInput required/>
                </BaseField>
            `
        });

        const fieldRef = () => wrapper.vm.$refs.fieldRef as { invalid: boolean,
            message: string };

        expect(fieldRef().invalid).toBe(false);
        expect(fieldRef().message).toBe('');

        const input = wrapper.find('input').element as HTMLInputElement;

        input.dispatchEvent(new Event('invalid'));
        await wrapper.vm.$nextTick();

        expect(fieldRef().invalid).toBe(true);
        expect(fieldRef().message).toBe(input.validationMessage);
    });

    it('links the label to the input via a shared id', () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: [
                    BaseLabel,
                    BaseInput
                ]
            }
        });

        const forAttribute = wrapper.find('label').attributes('for');

        expect(forAttribute).toBeTruthy();
        expect(wrapper.find('input').attributes('id')).toBe(forAttribute);
    });

    it.each([
        [
            'textarea',
            BaseTextarea
        ],
        [
            'select',
            BaseSelect
        ]
    ])('links the label to a %s via a shared id', (selector, component) => {
        const wrapper = mount(BaseField, {
            slots: {
                default: [
                    BaseLabel,
                    component
                ]
            }
        });

        expect(wrapper.find(selector).attributes('id')).toBe(wrapper.find('label').attributes('for'));
    });

    it.each([
        [
            'file input',
            BaseFile
        ],
        [
            'standalone checkbox',
            BaseCheckbox
        ]
    ])('links the label to a %s via a shared id', (_, component) => {
        const wrapper = mount(BaseField, {
            slots: {
                default: [
                    BaseLabel,
                    component
                ]
            }
        });

        expect(wrapper.find('input').attributes('id')).toBe(wrapper.find('label').attributes('for'));
    });

    it('links the label to a standalone radio via a shared id', () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: [
                    BaseLabel,
                    {
                        components: { BaseRadio },
                        template: '<BaseRadio value="foo"/>'
                    }
                ]
            }
        });

        expect(wrapper.find('input').attributes('id')).toBe(wrapper.find('label').attributes('for'));
    });

    it('lets an explicit id on the input win over the field id', () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: {
                    components: { BaseInput },
                    template: '<BaseInput id="custom"/>'
                }
            }
        });

        expect(wrapper.find('input').attributes('id')).toBe('custom');
    });

    it('lets an explicit "for" on the label win over the field id', () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: {
                    components: { BaseLabel },
                    template: '<BaseLabel for="custom"/>'
                }
            }
        });

        expect(wrapper.find('label').attributes('for')).toBe('custom');
    });

    it('does not apply the field id to checkboxes inside a group', () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: [
                    BaseLabel,
                    {
                        components: {
                            BaseCheckboxGroup,
                            BaseCheckbox
                        },
                        template: `
                            <BaseCheckboxGroup>
                                <BaseCheckbox value="a"/>
                                <BaseCheckbox value="b"/>
                            </BaseCheckboxGroup>
                        `
                    }
                ]
            }
        });

        const fieldId = wrapper.find('label').attributes('for');
        const ids = wrapper.findAll('input').map((input) => input.attributes('id'));

        expect(new Set(ids).size).toBe(2);
        expect(ids).not.toContain(fieldId);
    });

    it('links an item-level field label to a checkbox inside a group', () => {
        const wrapper = mount({
            components: {
                BaseCheckboxGroup,
                BaseField,
                BaseLabel,
                BaseCheckbox
            },
            template: `
                <BaseCheckboxGroup>
                    <BaseField>
                        <BaseLabel>Option A</BaseLabel>
                        <BaseCheckbox value="a"/>
                    </BaseField>
                </BaseCheckboxGroup>
            `
        });

        const forAttribute = wrapper.find('label').attributes('for');

        expect(forAttribute).toBeTruthy();
        expect(wrapper.find('input').attributes('id')).toBe(forAttribute);
    });

    it('links an item-level field label to a radio inside a group', () => {
        const wrapper = mount({
            components: {
                BaseRadioGroup,
                BaseField,
                BaseLabel,
                BaseRadio
            },
            template: `
                <BaseRadioGroup>
                    <BaseField>
                        <BaseLabel>Option A</BaseLabel>
                        <BaseRadio value="a"/>
                    </BaseField>
                </BaseRadioGroup>
            `
        });

        const forAttribute = wrapper.find('label').attributes('for');

        expect(forAttribute).toBeTruthy();
        expect(wrapper.find('input').attributes('id')).toBe(forAttribute);
    });

    it('clears the invalid state and message when the owning form is reset', async () => {
        const wrapper = mount({
            components: {
                BaseForm,
                BaseField,
                BaseInput
            },
            template: `
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseInput required/>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `
        });

        const input = wrapper.find('input');

        await wrapper.find('form').trigger('submit');

        expect(wrapper.find('.state').text()).not.toBe('false|');
        expect(input.attributes('aria-invalid')).toBe('true');

        wrapper.find('form').element.reset();
        await nextTick();

        expect(wrapper.find('.state').text()).toBe('false|');
        expect(input.attributes('aria-invalid')).toBeUndefined();

        wrapper.unmount();
    });

    it('keeps the error when the reset is cancelled', async () => {
        const wrapper = mount({
            components: {
                BaseForm,
                BaseField,
                BaseInput
            },
            template: `
                <BaseForm validate @reset.prevent>
                    <BaseField v-slot="{ invalid }">
                        <BaseInput required/>
                        <span class="state">{{ invalid }}</span>
                    </BaseField>
                </BaseForm>
            `
        });

        await wrapper.find('form').trigger('submit');
        expect(wrapper.find('.state').text()).toBe('true');

        wrapper.find('form').element.reset();
        await nextTick();
        await nextTick();

        expect(wrapper.find('.state').text()).toBe('true');
        expect(wrapper.find('input').attributes('aria-invalid')).toBe('true');

        wrapper.unmount();
    });

    it('flags the group, not its items, when each item has its own field', async () => {
        const wrapper = mount({
            components: {
                BaseForm,
                BaseField,
                BaseRadio,
                BaseRadioGroup
            },
            template: `
                <BaseForm validate>
                    <BaseRadioGroup legend="Delivery">
                        <BaseField v-slot="{ invalid }">
                            <BaseRadio value="standard" required/>
                            <span class="state">{{ invalid }}</span>
                        </BaseField>
                        <BaseField>
                            <BaseRadio value="express" required/>
                        </BaseField>
                    </BaseRadioGroup>
                </BaseForm>
            `
        });

        await wrapper.find('form').trigger('submit');

        expect(wrapper.find('fieldset').attributes('aria-invalid')).toBe('true');
        expect(wrapper.find('.state').text()).toBe('true');

        for (const radio of wrapper.findAll('input')) {
            expect(radio.attributes('aria-invalid')).toBeUndefined();
        }

        wrapper.unmount();
    });

    it('exposes its state read-only', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const wrapper = mount(BaseField, {
            slots: {
                default: '<input required>'
            }
        });
        const exposed = wrapper.vm as unknown as { invalid: boolean,
            message: string };

        exposed.invalid = true;
        exposed.message = 'Forged';
        await nextTick();

        expect(exposed.invalid).toBe(false);
        expect(exposed.message).toBe('');
        expect(warn).toHaveBeenCalled();

        warn.mockRestore();
        wrapper.unmount();
    });

    describe('with several controls', () => {
        function mountRange() {
            silenceWarnings();

            return mount({
                components: {
                    BaseForm,
                    BaseField,
                    BaseInput
                },
                template: `
                    <BaseForm validate>
                        <BaseField v-slot="{ invalid, message }">
                            <BaseInput class="from" required/>
                            <BaseInput class="to" required/>
                            <span class="state">{{ invalid }}|{{ message }}</span>
                        </BaseField>
                    </BaseForm>
                `
            }, { attachTo: document.body });
        }

        it('stays invalid until every flagged control is valid', async () => {
            const wrapper = mountRange();
            const from = wrapper.find<HTMLInputElement>('.from');
            const to = wrapper.find<HTMLInputElement>('.to');

            await wrapper.find('form').trigger('submit');

            expect(wrapper.find('.state').text()).toMatch(/^true\|.+/);

            await from.setValue('a');

            expect(wrapper.find('.state').text()).toBe(`true|${to.element.validationMessage}`);

            await to.setValue('b');

            expect(wrapper.find('.state').text()).toBe('false|');

            wrapper.unmount();
        });

        it('stops counting a control removed from the field', async () => {
            silenceWarnings();

            const wrapper = mount({
                components: {
                    BaseForm,
                    BaseField,
                    BaseInput
                },
                data: () => ({ showTo: true }),
                template: `
                    <BaseForm validate>
                        <BaseField v-slot="{ invalid }">
                            <BaseInput class="from" required/>
                            <BaseInput v-if="showTo" class="to" required/>
                            <span class="state">{{ invalid }}</span>
                        </BaseField>
                    </BaseForm>
                `
            }, { attachTo: document.body });

            await wrapper.find('form').trigger('submit');

            wrapper.vm.showTo = false;
            await nextTick();
            await wrapper.find('.from').setValue('a');

            expect(wrapper.find('.state').text()).toBe('false');

            wrapper.unmount();
        });

        it('clears the tracked controls on reset', async () => {
            const wrapper = mountRange();

            await wrapper.find('form').trigger('submit');
            wrapper.find('form').element.reset();
            await nextTick();

            expect(wrapper.find('.state').text()).toBe('false|');

            // Fixing a control after the reset must not resurrect the old state.
            await wrapper.find('.from').setValue('a');

            expect(wrapper.find('.state').text()).toBe('false|');

            wrapper.unmount();
        });
    });

    // A disabled or readonly control is barred from constraint validation, and a
    // custom error still leaves its `validity.valid` false.
    describe('with a control barred from validation', () => {
        function mountRejected(template: string) {
            return mount({
                components: {
                    BaseForm,
                    BaseField,
                    BaseInput
                },
                data: () => ({
                    disabled: false,
                    readonly: false,
                    rule: () => 'Rejected.'
                }),
                template
            }, { attachTo: document.body });
        }

        it.each([
            'disabled',
            'readonly'
        ])('clears the field when a control rejected by a rule becomes %s', async (state) => {
            const wrapper = mountRejected(`
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseInput :rule="rule" :disabled="disabled" :readonly="readonly"/>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `);

            // A rule is applied once the control is in the DOM.
            await nextTick();
            await wrapper.find('form').trigger('submit');

            expect(wrapper.find('.state').text()).toBe('true|Rejected.');

            await wrapper.setData({ [state]: true });

            expect(wrapper.find('.state').text()).toBe('false|');

            wrapper.unmount();
        });

        it('stays invalid with the message of the control still rejected', async () => {
            silenceWarnings();

            const wrapper = mountRejected(`
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseInput :rule="rule" :disabled="disabled"/>
                        <BaseInput class="to" required/>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `);
            const to = wrapper.find<HTMLInputElement>('.to');

            // A rule is applied once the control is in the DOM.
            await nextTick();
            await wrapper.find('form').trigger('submit');
            await wrapper.setData({ disabled: true });

            expect(wrapper.find('.state').text()).toBe(`true|${to.element.validationMessage}`);

            wrapper.unmount();
        });
    });

    // A form-associated custom element may expose `validity` without `willValidate`.
    it('keeps following a flagged control that has no willValidate', async () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: `
                    <template #default="{ invalid, message }">
                        <div class="widget"/>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </template>
                `
            }
        });
        const widget = wrapper.find('.widget').element;

        Object.defineProperties(widget, {
            validity: { value: { valid: false } },
            validationMessage: { value: 'Widget rejected.' }
        });

        widget.dispatchEvent(new Event('invalid'));
        widget.dispatchEvent(new Event('input', { bubbles: true }));
        await nextTick();

        expect(wrapper.find('.state').text()).toBe('true|Widget rejected.');
    });

    // A removed control fires no event, and nothing else may be left to sync.
    describe('with a flagged control removed', () => {
        function mountRemovable(template: string) {
            return mount({
                components: {
                    BaseForm,
                    BaseField,
                    BaseInput,
                    BaseCheckbox,
                    BaseCheckboxGroup
                },
                data: () => ({ show: true }),
                template
            }, { attachTo: document.body });
        }

        it('clears the field', async () => {
            const wrapper = mountRemovable(`
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseInput v-if="show" required/>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `);

            await wrapper.find('form').trigger('submit');
            await wrapper.setData({ show: false });

            expect(wrapper.find('.state').text()).toBe('false|');

            wrapper.unmount();
        });

        it('keeps the message of the control still flagged', async () => {
            silenceWarnings();

            const wrapper = mountRemovable(`
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseInput class="to" required/>
                        <BaseInput v-if="show" class="from" :rule="() => 'Rejected.'"/>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `);
            const to = wrapper.find<HTMLInputElement>('.to');

            // A rule is applied once the control is in the DOM.
            await nextTick();
            // The removed control speaks last, so its message is the one showing.
            to.element.dispatchEvent(new Event('invalid'));
            wrapper.find('.from').element.dispatchEvent(new Event('invalid'));
            await nextTick();

            expect(wrapper.find('.state').text()).toBe('true|Rejected.');

            await wrapper.setData({ show: false });

            expect(wrapper.find('.state').text()).toBe(`true|${to.element.validationMessage}`);

            wrapper.unmount();
        });

        it('clears a standalone group', async () => {
            const wrapper = mountRemovable(`
                <BaseForm validate>
                    <BaseCheckboxGroup>
                        <BaseCheckbox v-if="show" value="a" required/>
                    </BaseCheckboxGroup>
                </BaseForm>
            `);
            const fieldset = wrapper.find('fieldset');

            await wrapper.find('form').trigger('submit');

            expect(fieldset.attributes('aria-invalid')).toBe('true');

            await wrapper.setData({ show: false });

            expect(fieldset.attributes('aria-invalid')).toBeUndefined();
            expect(fieldset.attributes('data-invalid')).toBeUndefined();

            wrapper.unmount();
        });

        it('clears the enclosing field too', async () => {
            const wrapper = mountRemovable(`
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseField>
                            <BaseInput v-if="show" required/>
                        </BaseField>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `);

            await wrapper.find('form').trigger('submit');
            await wrapper.setData({ show: false });

            expect(wrapper.find('.state').text()).toBe('false|');

            wrapper.unmount();
        });

        it('clears a group inside a field', async () => {
            const wrapper = mountRemovable(`
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseCheckboxGroup>
                            <BaseCheckbox v-if="show" value="a" required/>
                        </BaseCheckboxGroup>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `);

            await wrapper.find('form').trigger('submit');
            await wrapper.setData({ show: false });

            expect(wrapper.find('.state').text()).toBe('false|');
            expect(wrapper.find('fieldset').attributes('aria-invalid')).toBeUndefined();

            wrapper.unmount();
        });

        it('clears a standalone group from a field around one item', async () => {
            const wrapper = mountRemovable(`
                <BaseForm validate>
                    <BaseCheckboxGroup>
                        <BaseField>
                            <BaseCheckbox v-if="show" value="a" required/>
                        </BaseField>
                    </BaseCheckboxGroup>
                </BaseForm>
            `);
            const fieldset = wrapper.find('fieldset');

            await wrapper.find('form').trigger('submit');

            expect(fieldset.attributes('aria-invalid')).toBe('true');

            await wrapper.setData({ show: false });

            expect(fieldset.attributes('aria-invalid')).toBeUndefined();

            wrapper.unmount();
        });

        it('does not flag the control swapped in before its own rejection', async () => {
            const wrapper = mountRemovable(`
                <BaseForm validate>
                    <BaseField v-slot="{ invalid, message }">
                        <BaseInput v-if="show" required/>
                        <BaseInput v-else type="email" required/>
                        <span class="state">{{ invalid }}|{{ message }}</span>
                    </BaseField>
                </BaseForm>
            `);

            await wrapper.find('form').trigger('submit');
            await wrapper.setData({ show: false });

            expect(wrapper.find('.state').text()).toBe('false|');
            expect(wrapper.find('input').attributes('aria-invalid')).toBeUndefined();

            wrapper.unmount();
        });
    });

    // An app filling a field itself — an address lookup, a restored draft —
    // fires no input event. The field must still notice the value now passes,
    // whichever control it holds.
    it.each([
        [
            'input',
            '<BaseInput v-model="value" required/>',
            'input',
            '',
            'filled'
        ],
        [
            'textarea',
            '<BaseTextarea v-model="value" required/>',
            'textarea',
            '',
            'filled'
        ],
        [
            'select',
            '<BaseSelect v-model="value" required :options="[\'a\']"><option value="">--</option></BaseSelect>',
            'select',
            '',
            'a'
        ],
        [
            'checkbox',
            '<BaseCheckbox v-model="value" required/>',
            'input',
            false,
            true
        ],
        [
            'radio',
            '<BaseRadio v-model="value" value="a" required/>',
            'input',
            '',
            'a'
        ]
    ])('clears the invalid state when the app fills a rejected %s', async (_, control, selector, empty, filled) => {
        const wrapper = mount({
            components: {
                BaseField,
                BaseInput,
                BaseTextarea,
                BaseSelect,
                BaseCheckbox,
                BaseRadio
            },
            data: () => ({
                value: empty
            }),
            template: `
                <BaseField v-slot="{ invalid, message }">
                    ${control}
                    <span class="state">{{ invalid }}|{{ message }}</span>
                </BaseField>
            `
        });

        const element = wrapper.find(selector);

        element.element.dispatchEvent(new Event('invalid'));
        await nextTick();

        expect(element.attributes('aria-invalid')).toBe('true');

        (wrapper.vm as unknown as { value: unknown }).value = filled;
        await flushPromises();

        expect((element.element as HTMLInputElement).validity.valid).toBe(true);
        expect(wrapper.find('.state').text()).toBe('false|');
        expect(element.attributes('aria-invalid')).toBeUndefined();
    });

    // A rich text editor or a third-party widget sits inside a field like any
    // other control and emits its own input events. It owns no validity state,
    // so the field must let those pass instead of reading one.
    it('ignores an input event coming from an element without a validity state', async () => {
        // Vue funnels a throwing event handler into the app error handler, so
        // dispatching alone would report a passing test on a crashing field.
        const errorHandler = vi.fn();

        const wrapper = mount({
            components: {
                BaseField,
                BaseInput
            },
            template: `
                <BaseField v-slot="{ invalid, message }">
                    <BaseInput required/>
                    <div contenteditable class="editor"/>
                    <span class="state">{{ invalid }}|{{ message }}</span>
                </BaseField>
            `
        }, {
            global: {
                config: { errorHandler }
            }
        });

        const input = wrapper.find('input').element as HTMLInputElement;

        input.dispatchEvent(new Event('invalid'));
        await nextTick();

        const state = wrapper.find('.state').text();

        expect(state).not.toBe('false|');

        wrapper.find('.editor').element.dispatchEvent(new Event('input', { bubbles: true }));
        await nextTick();

        expect(errorHandler).not.toHaveBeenCalled();
        expect(wrapper.find('.state').text()).toBe(state);
    });

    // `:aria-invalid="condition || undefined"` is a common Vue idiom: the key
    // reaches $attrs carrying undefined, which means "no attribute", not "I am
    // taking over". Reading it as an override would leave an invalid control
    // unflagged for assistive technology.
    it('keeps flagging the control when aria-invalid is passed as undefined', async () => {
        const wrapper = mount({
            components: {
                BaseForm,
                BaseField,
                BaseInput
            },
            template: `
                <BaseForm validate>
                    <BaseField>
                        <BaseInput required :aria-invalid="undefined"/>
                    </BaseField>
                </BaseForm>
            `
        });

        await wrapper.find('form').trigger('submit');

        expect(wrapper.find('input').attributes('aria-invalid')).toBe('true');

        wrapper.unmount();
    });

    // `null` is the other way Vue spells "no attribute", and template
    // expressions produce it as readily as undefined.
    it('keeps flagging the control when aria-invalid is passed as null', async () => {
        const wrapper = mount({
            components: {
                BaseForm,
                BaseField,
                BaseInput
            },
            template: `
                <BaseForm validate>
                    <BaseField>
                        <BaseInput required :aria-invalid="null"/>
                    </BaseField>
                </BaseForm>
            `
        });

        await wrapper.find('form').trigger('submit');

        expect(wrapper.find('input').attributes('aria-invalid')).toBe('true');

        wrapper.unmount();
    });

    it('lets an explicit aria-invalid value win over the field state', async () => {
        const wrapper = mount({
            components: {
                BaseForm,
                BaseField,
                BaseInput
            },
            template: `
                <BaseForm validate>
                    <BaseField>
                        <BaseInput required aria-invalid="false"/>
                    </BaseField>
                </BaseForm>
            `
        });

        await wrapper.find('form').trigger('submit');

        expect(wrapper.find('input').attributes('aria-invalid')).toBe('false');

        wrapper.unmount();
    });

    it('mounts and unmounts outside any form', () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: BaseInput
            }
        });

        expect(wrapper.find('input').exists()).toBe(true);

        wrapper.unmount();
    });

    it('does not apply the field id to radios inside a group', () => {
        const wrapper = mount(BaseField, {
            slots: {
                default: [
                    BaseLabel,
                    {
                        components: {
                            BaseRadioGroup,
                            BaseRadio
                        },
                        template: `
                            <BaseRadioGroup>
                                <BaseRadio value="a"/>
                                <BaseRadio value="b"/>
                            </BaseRadioGroup>
                        `
                    }
                ]
            }
        });

        const fieldId = wrapper.find('label').attributes('for');
        const ids = wrapper.findAll('input').map((input) => input.attributes('id'));

        expect(new Set(ids).size).toBe(2);
        expect(ids).not.toContain(fieldId);
    });
});
