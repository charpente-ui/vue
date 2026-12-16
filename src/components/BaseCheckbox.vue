<script setup lang="ts">
import { computed, inject, useAttrs, useTemplateRef, watchPostEffect } from 'vue';
import { isDev } from './internal/env';
import { checkboxGroupKey } from './internal/keys';
import { useFieldControl } from './internal/field';
import { hasOwnVModel } from './internal/model';
import { useCustomValidity } from './internal/validity';
import type { ValidationRule } from '../types';

defineOptions({
    name: 'CCheckbox',
    inheritAttrs: false
});

const props = defineProps<{
    value?: unknown
    rule?: ValidationRule<boolean | unknown[] | undefined, HTMLInputElement>
}>();

const localModel = defineModel<boolean | unknown[]>();
// A click clears the DOM mixed state before `change`: `v-model:indeterminate` hears it,
// so the app's state follows the box instead of going stale.
const indeterminate = defineModel<boolean>('indeterminate', { default: false });
const group = inject(checkboxGroupKey, null);
const model = group ? group.model : localModel;

// Inside a group the group's model is the one bound, so an item's own v-model
// would be dropped without a word.
if (isDev() && group && hasOwnVModel()) {
    console.warn('[Charpente] CCheckbox inside a CCheckboxGroup ignores its own v-model: bind v-model on the '
        + 'group and give the checkbox a `value`.');
}

const attrs = useAttrs();
const inputRef = useTemplateRef('input');
const { controlId, describedBy, ariaInvalid } = useFieldControl();

useCustomValidity(inputRef, model, () => props.rule);

const checkboxName = computed(() => {
    if (typeof attrs.name === 'string') {
        return attrs.name;
    }

    return group?.name.value;
});

watchPostEffect(() => {
    // Defensive null guard required by the `HTMLInputElement | null` ref type.
    // At runtime Vue always resolves the ref before the post-flush, so the falsy
    // branch is unreachable — excluded from coverage rather than fake-tested.
    /* v8 ignore next 2 */
    if (inputRef.value) {
        inputRef.value.indeterminate = indeterminate.value;
    }
});

function clearIndeterminate() {
    if (indeterminate.value) {
        indeterminate.value = false;
    }
}

// The native element, so an app can call what only the DOM offers:
// focus(), select(), showPicker(), reportValidity(). Vue's own `$el` would
// technically reach it, but it is untyped and an implementation detail.
defineExpose({
    el: inputRef
});
</script>

<template>
    <input v-bind="$attrs" :id="controlId" ref="input" v-model="model" :aria-describedby="describedBy"
           :aria-invalid="ariaInvalid" :name="checkboxName" type="checkbox" :value="value" @change="clearIndeterminate"/>
</template>
