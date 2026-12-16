<script setup lang="ts">
import { computed, inject, onMounted, useTemplateRef } from 'vue';
import { isDev } from './internal/env';
import { checkboxGroupKey, fieldKey, radioGroupKey } from './internal/keys';

defineOptions({
    name: 'CLabel',
    inheritAttrs: false
});

const props = defineProps<{
    for?: string
}>();

const field = inject(fieldKey, null);
const labelRef = useTemplateRef('label');

// `||`, not `??`: an empty string is not an id, and rendering `for=""` would
// break the label/control pairing instead of falling back to the field.
const labelFor = computed(() => {
    return props.for || field?.id.value;
});

// A label that neither wraps its control nor names one that exists labels
// nothing — silently: a group hands its items no field id, and a CField wrapping
// a whole group hands its id to no element. `control` is the browser's own answer
// to "what does this label label", so wrapping, `for` and an item-level CField
// are all recognised as they are.
if (isDev()) {
    const inGroup = !!inject(radioGroupKey, null) || !!inject(checkboxGroupKey, null);

    onMounted(() => {
        if (labelRef.value?.control) {
            return;
        }

        if (inGroup) {
            console.warn('[Charpente] CLabel inside a CRadioGroup or CCheckboxGroup is not associated with any '
                + 'control. Wrap the control in the label, pass `for`, or wrap the item in its own CField.');
        } else {
            console.warn('[Charpente] CLabel is not associated with any control. Put it in a CField next to its '
                + 'control, wrap the control in the label, or pass `for` with the id of an existing control.');
        }
    });
}

// The native element, kept consistent with the form controls so a ref on any
// Charpente component reaches its DOM node the same way.
defineExpose({
    el: labelRef
});
</script>

<template>
    <label ref="label" v-bind="$attrs" :for="labelFor">
        <slot/>
    </label>
</template>
