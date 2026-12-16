<script setup lang="ts">
import { computed, inject, useAttrs, useTemplateRef } from 'vue';
import { isDev } from './internal/env';
import { radioGroupKey } from './internal/keys';
import { useFieldControl } from './internal/field';
import { hasOwnVModel } from './internal/model';
import { useCustomValidity } from './internal/validity';
import type { ValidationRule } from '../types';

defineOptions({
    name: 'CRadio',
    inheritAttrs: false
});

const props = defineProps<{
    value: unknown
    rule?: ValidationRule<unknown, HTMLInputElement>
}>();

const localModel = defineModel<unknown>();
const group = inject(radioGroupKey, null);
const model = group ? group.model : localModel;

// Inside a group the group's model is the one bound, so an item's own v-model
// would be dropped without a word.
if (isDev() && group && hasOwnVModel()) {
    console.warn('[Charpente] CRadio inside a CRadioGroup ignores its own v-model: bind v-model on the group.');
}

const attrs = useAttrs();
const inputRef = useTemplateRef('input');
const { controlId, describedBy, ariaInvalid } = useFieldControl();

useCustomValidity(inputRef, model, () => props.rule);

const radioName = computed(() => {
    if (typeof attrs.name === 'string') {
        return attrs.name;
    }

    return group?.name.value;
});

// The native element, so an app can call what only the DOM offers:
// focus(), select(), showPicker(), reportValidity(). Vue's own `$el` would
// technically reach it, but it is untyped and an implementation detail.
defineExpose({
    el: inputRef
});
</script>

<template>
    <input v-bind="$attrs" :id="controlId" ref="input" v-model="model" :aria-describedby="describedBy"
           :aria-invalid="ariaInvalid" :name="radioName" :value="value" type="radio"/>
</template>
