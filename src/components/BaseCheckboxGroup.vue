<script setup lang="ts">
import { computed, provide, readonly, useAttrs, useModel, useTemplateRef } from 'vue';
import { checkboxGroupKey, fieldKey } from './internal/keys';
import { useFieldGroup } from './internal/field';

defineOptions({
    name: 'CCheckboxGroup',
    inheritAttrs: false
});

// Declared by hand instead of `defineModel()`, which types the prop and its event alike:
// `null` is accepted but never emitted, so a handler need not expect it.
const props = withDefaults(defineProps<{
    legend?: string;
    modelValue?: (string | number)[] | null;
    // Unused, declared so that a `v-model` modifier does not land on the fieldset.
    modelModifiers?: Record<string, boolean>;
}>(), {
    legend: undefined,
    modelValue: () => [],
    modelModifiers: () => ({})
});

defineEmits<{
    'update:modelValue': [value: (string | number)[]];
}>();

const model = useModel(props, 'modelValue');

// The items need an array: with `null`, a native checkbox `v-model` toggles a boolean.
// Normalized on read only, so nothing is emitted until the user checks a box.
const checked = computed({
    get: () => model.value ?? [],
    set: (value: (string | number)[]) => {
        model.value = value;
    }
});

const attrs = useAttrs();
const fieldsetRef = useTemplateRef('fieldset');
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

// Unlike radios, a shared name buys checkboxes no native behaviour (no mutual
// exclusion, no arrow-key navigation, no group-level required). Generating one
// would only submit the items under a meaningless key, so stay silent until the
// app provides one.
const name = computed(() => {
    return typeof attrs.name === 'string' ? attrs.name : undefined;
});

provide(checkboxGroupKey, {
    model: checked,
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
