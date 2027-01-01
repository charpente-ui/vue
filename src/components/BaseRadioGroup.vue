<script setup lang="ts">
import { computed, provide, readonly, useAttrs, useTemplateRef } from 'vue';
import { useGeneratedId } from './internal/id';
import { fieldKey, radioGroupKey } from './internal/keys';
import { useFieldGroup } from './internal/field';

defineOptions({
    name: 'CRadioGroup',
    inheritAttrs: false
});

defineProps<{
    legend?: string;
}>();

// Any value, as on a standalone CRadio. Not `unknown`: an app's annotated handler, such as
// `(value: string) => void` on `@update:modelValue`, would stop compiling under strictFunctionTypes.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const model = defineModel<any>();
const attrs = useAttrs();
const fieldsetRef = useTemplateRef('fieldset');
const generatedName = useGeneratedId();
const {
    describedBy,
    ariaInvalid,
    dataInvalid,
    itemField,
    standalone,
    invalid,
    message,
    onInvalid,
    onInput
} = useFieldGroup(fieldsetRef);

const name = computed(() => {
    return typeof attrs.name === 'string' ? attrs.name : generatedName;
});

provide(radioGroupKey, {
    model,
    name
});

// Mask any CField wrapping the whole group: its single id must not land on
// every item, and the description belongs to the fieldset below. A CField
// wrapping an individual item re-provides and wins.
provide(fieldKey, itemField);

// `name` belongs to the items: left on the fieldset, `form.elements[name]` would list
// the fieldset among the controls.
// A function, not a computed: spreading empty `attrs` reads no key, so a computed would
// never see an attribute added later.
function fieldsetAttrs() {
    const rest = { ...attrs };

    delete rest.name;

    return rest;
}

// The native element, kept consistent with the form controls so a ref on any
// Charpente component reaches its DOM node the same way.
defineExpose({
    el: fieldsetRef,
    invalid: readonly(invalid),
    message: readonly(message)
});
</script>

<template>
    <fieldset ref="fieldset" v-bind="fieldsetAttrs()" :aria-describedby="describedBy"
              :aria-invalid="ariaInvalid" :data-invalid="dataInvalid" @invalid.capture="standalone && onInvalid($event)"
              @input="standalone && onInput($event)" @change="standalone && onInput($event)">
        <legend v-if="legend">{{ legend }}</legend>
        <slot/>
    </fieldset>
</template>
