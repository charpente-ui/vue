<script setup lang="ts">
import { computed, useTemplateRef } from 'vue';
import { useFieldControl } from './internal/field';
import { useModifiedModel } from './internal/modifiers';
import { useCustomValidity } from './internal/validity';
import type { ValidationRule } from '../types';

defineOptions({
    name: 'CTextarea',
    inheritAttrs: false
});

const props = defineProps<{
    rule?: ValidationRule<string | number | undefined, HTMLTextAreaElement>
}>();

const [
    model,
    modifiers
] = defineModel<string | number | null, 'trim' | 'number' | 'lazy'>();
const { raw, handleChange } = useModifiedModel(model, modifiers);
const textareaRef = useTemplateRef('textarea');
const { controlId, describedBy, ariaInvalid } = useFieldControl();

// `null` is an empty field, as for the element: a rule receives `undefined` for it, so
// the rule types stay as they are.
const ruleValue = computed(() => model.value ?? undefined);

useCustomValidity(textareaRef, ruleValue, () => props.rule);

// The native element, so an app can call what only the DOM offers:
// focus(), select(), showPicker(), reportValidity(). Vue's own `$el` would
// technically reach it, but it is untyped and an implementation detail.
defineExpose({
    el: textareaRef
});
</script>

<template>
    <textarea v-if="modifiers.lazy" v-bind="$attrs" :id="controlId" ref="textarea" v-model.lazy="raw"
              :aria-describedby="describedBy" :aria-invalid="ariaInvalid" @change="handleChange"/>
    <textarea v-else v-bind="$attrs" :id="controlId" ref="textarea" v-model="raw" :aria-describedby="describedBy"
              :aria-invalid="ariaInvalid" @change="handleChange"/>
</template>
