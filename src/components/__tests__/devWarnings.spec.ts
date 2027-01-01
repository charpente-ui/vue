import { mount } from '@vue/test-utils';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { MockInstance } from 'vitest';
import BaseCheckbox from '../BaseCheckbox.vue';
import BaseCheckboxGroup from '../BaseCheckboxGroup.vue';
import BaseField from '../BaseField.vue';
import BaseInput from '../BaseInput.vue';
import BaseLabel from '../BaseLabel.vue';
import BaseRadio from '../BaseRadio.vue';
import BaseRadioGroup from '../BaseRadioGroup.vue';

const components = {
    BaseCheckbox,
    BaseCheckboxGroup,
    BaseField,
    BaseInput,
    BaseLabel,
    BaseRadio,
    BaseRadioGroup
};

// Each warning names a mistake that otherwise fails silently. They are
// development-only: the guard is left for the app's bundler to resolve, so a
// production build carries neither the check nor the message.
describe('development warnings', () => {
    let warn: MockInstance<typeof console.warn>;

    beforeEach(() => {
        warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(() => {
        warn.mockRestore();
        vi.unstubAllEnvs();
        vi.unstubAllGlobals();
    });

    function charpenteWarnings() {
        return warn.mock.calls.map(([
            message
        ]) => String(message)).filter((message) => message.startsWith('[Charpente]'));
    }

    describe('a CLabel inside a group', () => {
        it.each([
            [
                'next to its radio',
                '<BaseRadioGroup><BaseRadio value="a"/><BaseLabel>A</BaseLabel></BaseRadioGroup>'
            ],
            [
                'next to its checkbox',
                '<BaseCheckboxGroup><BaseCheckbox value="a"/><BaseLabel>A</BaseLabel></BaseCheckboxGroup>'
            ],
            [
                'in a group wrapped by a CField',
                '<BaseField><BaseRadioGroup><BaseRadio value="a"/><BaseLabel>A</BaseLabel></BaseRadioGroup></BaseField>'
            ]
        ])('warns when it labels nothing, %s', (_, template) => {
            mount({
                components,
                template
            });

            expect(charpenteWarnings()).toEqual([
                expect.stringContaining('CLabel inside a CRadioGroup or CCheckboxGroup')
            ]);
        });

        it.each([
            [
                'wrapping its control',
                '<BaseRadioGroup><BaseLabel><BaseRadio value="a"/> A</BaseLabel></BaseRadioGroup>'
            ],
            [
                'naming it with for',
                '<BaseRadioGroup><BaseRadio id="a" value="a"/><BaseLabel for="a">A</BaseLabel></BaseRadioGroup>'
            ],
            [
                'inside an item-level CField',
                '<BaseRadioGroup><BaseField><BaseRadio value="a"/><BaseLabel>A</BaseLabel></BaseField></BaseRadioGroup>'
            ]
        ])('stays silent when %s', (_, template) => {
            mount({
                components,
                template
            }, {
                attachTo: document.body
            }).unmount();

            expect(charpenteWarnings()).toEqual([]);
        });

        // A CField around a whole group hands its id to no element: the group
        // passes none to its items.
        it('warns when a CField around a group gives the label nothing to label', () => {
            mount({
                components,
                template: '<BaseField><BaseLabel>Size</BaseLabel><BaseRadioGroup><BaseRadio value="a"/></BaseRadioGroup></BaseField>'
            }, {
                attachTo: document.body
            }).unmount();

            expect(charpenteWarnings()).toEqual([
                expect.stringContaining('CLabel is not associated with any control')
            ]);
        });

        it('stays silent outside a group when the field pairs the label', () => {
            mount({
                components,
                template: '<BaseField><BaseLabel>Name</BaseLabel><BaseInput/></BaseField>'
            }, {
                attachTo: document.body
            }).unmount();

            expect(charpenteWarnings()).toEqual([]);
        });
    });

    describe('an item v-model inside a group', () => {
        it.each([
            [
                'CCheckbox',
                '<BaseCheckboxGroup><BaseCheckbox v-model="own" value="a"/></BaseCheckboxGroup>'
            ],
            [
                'CRadio',
                '<BaseRadioGroup><BaseRadio v-model="own" value="a"/></BaseRadioGroup>'
            ]
        ])('warns that the %s v-model is ignored', (name, template) => {
            mount({
                components,
                data: () => ({
                    own: false
                }),
                template
            });

            expect(charpenteWarnings()).toEqual([
                expect.stringContaining(`${name} inside a`)
            ]);
        });

        // Vue casts an absent boolean prop to `false`: reading the prop would
        // flag every checkbox of every group.
        it.each([
            '<BaseCheckboxGroup><BaseCheckbox value="a"/></BaseCheckboxGroup>',
            '<BaseRadioGroup><BaseRadio value="a"/></BaseRadioGroup>'
        ])('stays silent without one: %s', (template) => {
            mount({
                components,
                template
            });

            expect(charpenteWarnings()).toEqual([]);
        });

        it('stays silent on a standalone item with its own v-model', () => {
            mount({
                components,
                data: () => ({
                    own: false
                }),
                template: '<BaseCheckbox v-model="own"/><BaseRadio v-model="own" value="a"/>'
            });

            expect(charpenteWarnings()).toEqual([]);
        });
    });

    describe('a CField holding several controls', () => {
        it.each([
            [
                'two inputs',
                '<BaseField><BaseInput/><BaseInput/></BaseField>'
            ],
            [
                'two checkboxes under an explicit field id',
                '<BaseField id="own"><BaseCheckbox/><BaseCheckbox/></BaseField>'
            ]
        ])('warns about the duplicate id: %s', (_, template) => {
            mount({
                components,
                template
            });

            expect(charpenteWarnings()).toEqual([
                expect.stringContaining('one CField per control')
            ]);
        });

        it.each([
            [
                'a group',
                '<BaseField><BaseRadioGroup><BaseRadio value="a"/><BaseRadio value="b"/></BaseRadioGroup></BaseField>'
            ],
            [
                'one CField per group item',
                '<BaseField><BaseCheckboxGroup><BaseField><BaseCheckbox value="a"/></BaseField>'
                    + '<BaseField><BaseCheckbox value="b"/></BaseField></BaseCheckboxGroup></BaseField>'
            ],
            [
                'a nested CField',
                '<BaseField><BaseInput/><BaseField><BaseInput/></BaseField></BaseField>'
            ],
            [
                'an explicit id on the other control',
                '<BaseField><BaseInput/><BaseInput id="other"/></BaseField>'
            ]
        ])('stays silent with %s', (_, template) => {
            mount({
                components,
                template
            });

            expect(charpenteWarnings()).toEqual([]);
        });
    });

    it('stays silent in a production build', () => {
        vi.stubEnv('NODE_ENV', 'production');

        mount({
            components,
            data: () => ({
                own: false
            }),
            template: `
                <BaseRadioGroup><BaseRadio v-model="own" value="a"/><BaseLabel>A</BaseLabel></BaseRadioGroup>
                <BaseCheckboxGroup><BaseCheckbox v-model="own" value="b"/></BaseCheckboxGroup>
                <BaseField><BaseInput/><BaseInput/></BaseField>
            `
        });

        expect(charpenteWarnings()).toEqual([]);
    });

    // Loaded without a bundler (import map, CDN ESM), `process` does not exist.
    it('neither throws nor warns when process is unavailable', () => {
        vi.stubGlobal('process', undefined);

        expect(() => mount({
            components,
            data: () => ({
                own: false
            }),
            template: `
                <BaseLabel>Alone</BaseLabel>
                <BaseRadioGroup><BaseRadio v-model="own" value="a"/></BaseRadioGroup>
                <BaseCheckboxGroup><BaseCheckbox v-model="own" value="b"/></BaseCheckboxGroup>
                <BaseField><BaseInput/><BaseInput/></BaseField>
            `
        })).not.toThrow();

        expect(charpenteWarnings()).toEqual([]);
    });
});
